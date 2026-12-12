using Microsoft.Extensions.DependencyInjection;
using ResumeTailor.Application.Common.Interfaces;
using ResumeTailor.Application.Common.Models;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Application.Library.Generation.Skills.Models;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Domain.Library;
using ResumeTailor.Domain.Profile;

namespace ResumeTailor.Application.Library.Generation.Skills;

public sealed class SkillsGenerationService(
    ILibraryExperienceRepository experienceRepository,
    IAiGenerator<LibrarySkillsAiOutput> aiGenerator,
    IUnitOfWork unitOfWork,
    IServiceScopeFactory scopeFactory)
{
    public async Task<LibrarySkillsAiInput> CreateInputAsync(LibraryHeader header, CancellationToken cancellationToken = default)
    {
        var experienceContent = await experienceRepository
            .GetBulletsAndSummaryAsStringForAiInput(header.AccountId, cancellationToken);

        return CreateLibrarySkillsAiInput(experienceContent, header.Skills, header.SkillCategories);
    }

    public Task<AiResult<LibrarySkillsAiOutput>> GenerateAsync(
        LibrarySkillsAiInput input,
        CancellationToken cancellationToken = default)
    {
        var context = SkillsAiDefinition.CreateContext(input);

        return aiGenerator.GenerateAsync(
            context,
            cancellationToken);
    }

    public async Task ApplyGeneratedSkillsAsync(
        int accountId,
        int operationId,
        Guid leaseToken,
        LibrarySkillsAiOutput output,
        AiMetaData aiMetaData,
        CancellationToken cancellationToken = default)
    {
        await unitOfWork.ExecuteWithRetryAsync(async ct =>
        {
            await using var scope = scopeFactory.CreateAsyncScope();

            var scopedLibraryHeaderRepository = scope.ServiceProvider
                .GetRequiredService<ILibraryHeaderRepository>();

            var scopedOperationRepository = scope.ServiceProvider
                .GetRequiredService<ILibraryGenerationOperationRepository>();

            var scopedUnitOfWork = scope.ServiceProvider
                .GetRequiredService<IUnitOfWork>();

            await using var transaction = await scopedUnitOfWork
                .BeginTransactionAsync(System.Data.IsolationLevel.Serializable, ct);

            // Step 1: Retrieve the generation operation.
            var operation = await scopedOperationRepository
                .GetByIdAsync(operationId, ct)
                ?? throw new InvalidOperationException(
                    "Library generation operation was not found.");

            if (operation.AccountId != accountId ||
                operation.Type != LibraryGenerationType.GenerateSkills ||
                operation.LeaseToken != leaseToken)
            {
                throw new InvalidOperationException(
                    "Invalid library generation operation.");
            }

            // Handles retries after an already successful commit.
            if (operation.Status == LibraryGenerationStatus.Completed)
            {
                return;
            }

            if (operation.Status != LibraryGenerationStatus.Generating ||
                operation.LeaseExpiresAt <= DateTime.UtcNow)
            {
                throw new InvalidOperationException(
                    "Library generation operation is no longer active.");
            }

            // Step 2: Retrieve the current account.
            var header = await scopedLibraryHeaderRepository.GetByAccountIdForUpdatingAsync(accountId, ct)
                ?? throw new DirectoryNotFoundException("Library header was not found.");

            // Step 3: Revalidate against the current library header.
            var currentInput = CreateLibrarySkillsAiInput(
                string.Empty,
                header.Skills,
                header.SkillCategories);

            SkillsAiDefinition.ValidateAiOutput(currentInput, output);

            // Step 4: Create the new categories.
            foreach (var category in output.Categories)
            {
                header.AddSkillCategory(category.Value.Trim());
            }

            // Step 5: Save categories to obtain their database IDs.
            if (output.Categories.Count > 0)
            {
                await scopedUnitOfWork.SaveChangesAsync(ct);
            }

            // Step 6: Map temporary AI IDs to database IDs.
            var categoryIdMap = output.Categories.ToDictionary(
                category => category.Id,
                category => header.SkillCategories
                    .Single(c => string.Equals(
                        c.Value.Trim(),
                        category.Value.Trim(),
                        StringComparison.OrdinalIgnoreCase))
                    .Id);

            // Step 7: Create or categorize skills.
            foreach (var skill in output.Skills)
            {
                var categoryId = ResolveCategoryId(skill.CategoryId, categoryIdMap);

                if (skill.Id < 0)
                {
                    header.AddSkill(skill.Value.Trim(), categoryId);
                } else
                {
                    var existingSkill = header.Skills
                        .Single(s => s.Id == skill.Id);

                    if (existingSkill.CategoryId != categoryId)
                    {
                        header.SetSkillCategory(skill.Id, categoryId);
                    }
                }
            }

            // Step 8: Complete the generation operation.
            if (operation.LeaseExpiresAt <= DateTime.UtcNow)
            {
                throw new InvalidOperationException("Library generation lease has expired.");
            }

            operation.Complete(leaseToken, CreateLibraryAiMetaData(aiMetaData));

            // Step 9: Save and commit everything.
            await scopedUnitOfWork.SaveChangesAsync(ct);

            await transaction.CommitAsync(ct);

        }, cancellationToken);
    }

    private static LibraryAiMetaData CreateLibraryAiMetaData(AiMetaData aiMetaData)
    {
        return new LibraryAiMetaData(
            model: aiMetaData.Model,
            inputTokens: aiMetaData.InputTokens,
            outputTokens: aiMetaData.OutputTokens,
            totalTokens: aiMetaData.TotalTokens,
            cost: aiMetaData.Cost);
    }

    private static LibrarySkillsAiInput CreateLibrarySkillsAiInput(
        string experienceContent,
        IReadOnlyCollection<Skill> existingSkills,
        IReadOnlyCollection<SkillCategory> existingCategories)
    {
        return new LibrarySkillsAiInput
        (
            ExperienceContent: experienceContent,

            Skills: existingSkills.Select(s => new LibrarySkillAiData(
                Id: s.Id,
                Value: s.Value,
                CategoryId: s.CategoryId
            )).ToList(),

            Categories: existingCategories.Select(c => new LibrarySkillCategoryAiData(
                Id: c.Id,
                Value: c.Value
            )).ToList()
        );
    }

    private static int? ResolveCategoryId(int? categoryId, IReadOnlyDictionary<int, int> categoryIdMap)
    {
        if (categoryId is null)
        {
            return null;
        }

        if (categoryId > 0)
        {
            return categoryId;
        }

        if (categoryIdMap.TryGetValue(
            categoryId.Value, out var resolvedId))
        {
            return resolvedId;
        }

        throw new InvalidOperationException(
            "Unable to resolve the generated category.");
    }
}
