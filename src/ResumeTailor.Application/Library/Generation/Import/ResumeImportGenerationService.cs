using Microsoft.Extensions.DependencyInjection;
using ResumeTailor.Application.Common.Interfaces;
using ResumeTailor.Application.Common.Models;
using ResumeTailor.Application.Library.Generation.Import.Models;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Application.Profile.Education.Interfaces;
using ResumeTailor.Domain.Common;
using ResumeTailor.Domain.Library;
using ResumeTailor.Domain.Profile;

namespace ResumeTailor.Application.Library.Generation.Import;

public sealed class ResumeImportGenerationService(
    IAiGenerator<ResumeImportResult> aiGenerator,
    IUnitOfWork unitOfWork,
    IServiceScopeFactory scopeFactory)
{
    public Task<AiResult<ResumeImportResult>> GenerateAsync(string resumeText, CancellationToken cancellationToken = default)
    {
        var context = ResumeImportAiDefinition.CreateContext(resumeText);

        return aiGenerator.GenerateAsync(context, cancellationToken);
    }

    public async Task ApplyImportedResumeAsync(
        int accountId,
        int operationId,
        Guid leaseToken,
        ResumeImportResult output,
        AiMetaData aiMetaData,
        CancellationToken cancellationToken = default)
    {
        await unitOfWork.ExecuteWithRetryAsync(async ct =>
        {
            await using var scope = scopeFactory.CreateAsyncScope();

            var scopedHeaderRepository = scope.ServiceProvider
                .GetRequiredService<ILibraryHeaderRepository>();

            var scopedOperationRepository = scope.ServiceProvider
                .GetRequiredService<ILibraryGenerationOperationRepository>();

            var scopedUnitOfWork = scope.ServiceProvider
                .GetRequiredService<IUnitOfWork>();

            var scopedExperienceRepository = scope.ServiceProvider
                .GetRequiredService<ILibraryExperienceRepository>();

            var scopedEducationRepository = scope.ServiceProvider
                .GetRequiredService<IEducationRepository>();

            await using var transaction = await scopedUnitOfWork
                .BeginTransactionAsync(
                    System.Data.IsolationLevel.Serializable,
                    ct);

            // Step 1: Retrieve the generation operation.
            var operation = await scopedOperationRepository
                .GetByIdAsync(operationId, ct)
                ?? throw new InvalidOperationException(
                    "Library generation operation was not found.");

            if (operation.AccountId != accountId ||
                operation.Type != LibraryGenerationType.ImportResume ||
                operation.LeaseToken != leaseToken)
            {
                throw new InvalidOperationException(
                    "Invalid library generation operation.");
            }

            // Handle retries after an already successful commit.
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

            // Step 2: Retrieve or create the library header.
            var libraryHeader = await scopedHeaderRepository.GetByAccountIdForUpdatingAsync(accountId, ct);

            if (libraryHeader is null)
            {
                libraryHeader = new LibraryHeader(
                    accountId: accountId,
                    email: string.Empty,
                    phoneNumber: null,
                    displayName: string.Empty,
                    location: string.Empty,
                    dateFormat: ResumeDateFormat.MMM_YYYY,
                    summary: null);

                scopedHeaderRepository.Add(libraryHeader);
            }

            // Step 3: Apply imported header information.
            ApplyHeader(libraryHeader, output.Header, output.Summary);

            // Step 4: Apply imported experiences.
            await ApplyExperiencesAsync(
                accountId,
                output.Experiences,
                scopedExperienceRepository,
                ct);

            // Step 5: Apply imported education.
            await ApplyEducationsAsync(
                accountId,
                output.Educations,
                scopedEducationRepository,
                ct);

            // Step 6: Apply imported skills.
            await ApplySkillsAsync(
                libraryHeader,
                output.Skills,
                scopedUnitOfWork,
                ct);

            // Step 7: Complete the generation operation.
            if (operation.LeaseExpiresAt <= DateTime.UtcNow)
            {
                throw new InvalidOperationException(
                    "Library generation lease has expired.");
            }

            operation.Complete(
                leaseToken,
                LibraryAiMetaDataMapper.Create(aiMetaData));

            // Step 8: Save and commit.
            await scopedUnitOfWork.SaveChangesAsync(ct);

            await transaction.CommitAsync(ct);

        }, cancellationToken);
    }

    private static void ApplyHeader(
    LibraryHeader libraryHeader,
    ImportedHeader header,
    string? summary)
    {
        libraryHeader.Update(
            email: PreserveExisting(libraryHeader.Email, header.Email)
                ?? string.Empty,

            phoneNumber: PreserveExisting(
                libraryHeader.PhoneNumber, header.PhoneNumber),

            displayName: PreserveExisting(
                libraryHeader.DisplayName, header.DisplayName)
                ?? string.Empty,

            location: PreserveExisting(
                libraryHeader.Location, header.Location)
                ?? string.Empty,

            dateFormat: libraryHeader.DateFormat,

            summary: PreserveExisting(libraryHeader.Summary, summary));

        // Add the imported professional title.
        if (!string.IsNullOrWhiteSpace(header.Title))
        {
            var title = header.Title.Trim();

            if (!libraryHeader.Titles.Any(t => ValuesMatch(t.Value, title)))
            {
                libraryHeader.AddTitle(
                    title,
                    isPrimary: libraryHeader.Titles.Count == 0);
            }
        }

        // Add imported personal links.
        foreach (var link in header.PersonalLinks ?? [])
        {
            if (link is null || string.IsNullOrWhiteSpace(link.Url))
            {
                continue;
            }

            var url = link.Url.Trim();

            if (!Uri.TryCreate(url, UriKind.Absolute, out var uri) ||
                (uri.Scheme != Uri.UriSchemeHttps &&
                 uri.Scheme != Uri.UriSchemeHttp))
            {
                continue;
            }

            if (libraryHeader.PersonalLinks.Any(l =>
                string.Equals(
                    l.Url.Trim(),
                    url,
                    StringComparison.Ordinal)))
            {
                continue;
            }

            var displayName = Normalize(link.DisplayName)
                ?? uri.Host;

            libraryHeader.AddPersonalLink(displayName, url);
        }
    }

    private static string? Normalize(string? value)
    {
        return string.IsNullOrWhiteSpace(value)
            ? null
            : value.Trim();
    }

    private static string? PreserveExisting(
        string? existing,
        string? imported)
    {
        return string.IsNullOrWhiteSpace(existing)
            ? Normalize(imported)
            : existing;
    }

    private static bool ValuesMatch(
        string? first,
        string? second)
    {
        return string.Equals(
            Normalize(first),
            Normalize(second),
            StringComparison.OrdinalIgnoreCase);
    }

    private static async Task ApplySkillsAsync(
    LibraryHeader libraryHeader,
    IReadOnlyList<ImportedSkillCategory> categories,
    IUnitOfWork unitOfWork,
    CancellationToken cancellationToken)
    {
        var categoriesAdded = false;

        // Step 1: Create missing categories.
        foreach (var importedCategory in categories)
        {
            var categoryName = Normalize(importedCategory.Category);

            if (categoryName is null)
            {
                continue;
            }

            if (!importedCategory.Skills.Any(
                skill => !string.IsNullOrWhiteSpace(skill)))
            {
                continue;
            }

            var categoryExists = libraryHeader.SkillCategories.Any(
                c => ValuesMatch(c.Value, categoryName));

            if (!categoryExists)
            {
                libraryHeader.AddSkillCategory(categoryName);
                categoriesAdded = true;
            }
        }

        // Step 2: Obtain database-generated category IDs.
        if (categoriesAdded)
        {
            await unitOfWork.SaveChangesAsync(cancellationToken);
        }

        // Step 3: Add missing skills.
        foreach (var importedCategory in categories)
        {
            var categoryName = Normalize(importedCategory.Category);

            var categoryId = categoryName is null
                ? null
                : libraryHeader.SkillCategories
                    .FirstOrDefault(c =>
                        ValuesMatch(c.Value, categoryName))
                    ?.Id;

            foreach (var importedSkill in importedCategory.Skills)
            {
                var skillName = Normalize(importedSkill);

                if (skillName is null)
                {
                    continue;
                }

                var skillExists = libraryHeader.Skills.Any(
                    s => ValuesMatch(s.Value, skillName));

                if (skillExists)
                {
                    continue;
                }

                libraryHeader.AddSkill(skillName, categoryId);
            }
        }
    }

    private static async Task ApplyExperiencesAsync(
    int accountId,
    IReadOnlyList<ImportedExperience> importedExperiences,
    ILibraryExperienceRepository experienceRepository,
    CancellationToken cancellationToken)
    {
        var existingExperiences = (await experienceRepository
            .GetAllByAccountIdAsync(accountId, cancellationToken))
            .ToList();

        foreach (var imported in importedExperiences)
        {
            var title = Normalize(imported.Title);

            if (title is null)
            {
                continue;
            }

            var organization = Normalize(imported.Organization);

            var alreadyExists = existingExperiences.Any(e =>
                e.Type == imported.Type &&
                ValuesMatch(e.Title, title) &&
                ValuesMatch(e.Organization, organization) &&
                e.Started == imported.StartDate &&
                e.Ended == imported.EndDate);

            if (alreadyExists)
            {
                continue;
            }

            var experience = new LibraryExperience(
                accountId: accountId,
                type: imported.Type,
                title: title,
                organization: organization,
                location: Normalize(imported.Location),
                started: imported.StartDate,
                ended: imported.EndDate,
                letAiChooseSummary: true,
                link: null,
                techStack: null,
                letAiChooseBullets: true,
                maxBulletsToChoose: null);

            AddImportedSummary(experience, imported.Summary);
            AddImportedBullets(experience, imported.Bullets);

            experienceRepository.Add(experience);

            existingExperiences.Add(experience);
        }
    }

    private static void AddImportedBullets(
    LibraryExperience experience,
    IReadOnlyList<string> importedBullets)
    {
        var bullets = importedBullets
            .Where(b => !string.IsNullOrWhiteSpace(b))
            .Select(b => b.Trim())
            .Distinct(StringComparer.OrdinalIgnoreCase);

        foreach (var bullet in bullets)
        {
            experience.AddBullet(
                new LibraryBullet(
                    experienceId: experience.Id,
                    value: bullet));
        }
    }

    private static void AddImportedSummary(
    LibraryExperience experience,
    string? importedSummary)
    {
        var value = Normalize(importedSummary);

        if (value is null)
        {
            return;
        }

        var summary = new LibrarySummary(
            experienceId: experience.Id,
            value: value);

        experience.AddSummary(summary);
        experience.SetPrimarySummary(summary);
    }

    private static async Task ApplyEducationsAsync(
    int accountId,
    IReadOnlyList<ImportedEducation> importedEducations,
    IEducationRepository educationRepository,
    CancellationToken cancellationToken)
    {
        var activeEducations = await educationRepository
            .GetListByAccountIdAsync(
                accountId,
                archived: false,
                cancellationToken: cancellationToken);

        var archivedEducations = await educationRepository
            .GetListByAccountIdAsync(
                accountId,
                archived: true,
                cancellationToken: cancellationToken);

        var existingEducations = activeEducations
            .Concat(archivedEducations)
            .ToList();

        var addedEducations = new List<LibraryEducation>();

        foreach (var imported in importedEducations)
        {
            var institutionName = Normalize(imported.InstitutionName);
            var qualification = Normalize(imported.Qualification);
            var fieldOfStudy = Normalize(imported.FieldOfStudy);

            if (institutionName is null || qualification is null)
            {
                continue;
            }

            var alreadyExists = existingEducations.Any(e =>
                e.Type == imported.Type &&
                ValuesMatch(e.InstitutionName, institutionName) &&
                ValuesMatch(e.Qualification, qualification) &&
                ValuesMatch(e.FieldOfStudy, fieldOfStudy) &&
                e.Started == imported.Started &&
                e.Ended == imported.Ended);

            var alreadyAdded = addedEducations.Any(e =>
                e.Type == imported.Type &&
                ValuesMatch(e.InstitutionName, institutionName) &&
                ValuesMatch(e.Qualification, qualification) &&
                ValuesMatch(e.FieldOfStudy, fieldOfStudy) &&
                e.Started == imported.Started &&
                e.Ended == imported.Ended);

            if (alreadyExists || alreadyAdded)
            {
                continue;
            }

            var education = new LibraryEducation(
                accountId: accountId,
                type: imported.Type,
                institutionName: institutionName,
                qualification: qualification,
                fieldOfStudy: fieldOfStudy,
                gpa: imported.Gpa,
                location: Normalize(imported.Location),
                started: imported.Started,
                ended: imported.Ended,
                useForResume: true);

            educationRepository.Add(education);

            addedEducations.Add(education);
        }
    }
}
