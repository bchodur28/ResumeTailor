using Microsoft.Extensions.Logging;
using ResumeTailor.Application.Common.Exceptions;
using ResumeTailor.Application.Common.Interfaces;
using ResumeTailor.Application.Common.Models;
using ResumeTailor.Application.Library.Generation.Import;
using ResumeTailor.Application.Library.Generation.Import.Models;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Application.Library.Generation.Skills;
using ResumeTailor.Application.Library.Generation.Skills.Models;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using ResumeTailor.Domain.Accounts;
using ResumeTailor.Domain.Library;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace ResumeTailor.Application.Library.Generation;

public class LibraryGeneratorService(
    IAccountRepository accountRepository,
    ILibraryHeaderRepository libraryHeaderRepository,
    SkillsGenerationService skillsGenerationService,
    ILibraryGenerationOperationService generationOperationService,
    ResumeImportGenerationService resumeImportGenerationService,
    ILogger<LibraryGeneratorService> logger) : ILibraryGeneratorService
{
    public async Task GenerateSkillsWithCategories(string auth0UserId, Guid requestId, CancellationToken cancellationToken = default)
    {
        if (requestId == Guid.Empty)
        {
            throw new ArgumentException("Request ID cannot be empty.", nameof(requestId));
        }

        var account = await accountRepository.GetAccountForUpdatingAsync(auth0UserId, cancellationToken)
            ?? throw new DirectoryNotFoundException("Account was not found.");

        if (account.Plan == AccountPlan.Free)
        {
            throw new ForbiddenException("AI skill generation requires a Premium plan.");
        }

        var header = await libraryHeaderRepository.GetByAccountIdAsync(account.Id, cancellationToken)
            ?? throw new DirectoryNotFoundException("Library header was not found.");

        var input = await skillsGenerationService.CreateInputAsync(header, cancellationToken);

        await ExecuteGenerationAsync<LibrarySkillsAiOutput>(
            accountId: account.Id,
            requestId: requestId,
            type: LibraryGenerationType.GenerateSkills,
            generateAsync: ct =>
                skillsGenerationService.GenerateAsync(input, ct),
            applyAsync: async (start, result, metadata, ct) =>
            {
                SkillsAiDefinition.ValidateAiOutput(input, result);

                await skillsGenerationService.ApplyGeneratedSkillsAsync(
                    account.Id,
                    start.OperationId,
                    start.LeaseToken,
                    result,
                    metadata,
                    ct);
            },
            cancellationToken: cancellationToken);
    }

    public async Task RewriteBulletsForExperience(string auth0UserId, Guid requestId, CancellationToken cancellationToken = default)
    {
        if (requestId == Guid.Empty)
        {
            throw new ArgumentException("Request ID cannot be empty.", nameof(requestId));
        }

        var account = await accountRepository.GetAccountForUpdatingAsync(auth0UserId, cancellationToken)
            ?? throw new DirectoryNotFoundException("Account was not found.");

        if (account.Plan == AccountPlan.Free)
        {
            throw new ForbiddenException("AI bullet rewrite requires a Premium plan.");
        }
    }

    public async Task ImportResumeAsync(string auth0UserId, Guid requestId, string resumeText, CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(resumeText);

        if (requestId == Guid.Empty)
        {
            throw new ArgumentException(
                "Request ID cannot be empty.",
                nameof(requestId));
        }

        var account = await accountRepository.GetAccountForUpdatingAsync(auth0UserId, cancellationToken)
            ?? throw new DirectoryNotFoundException("Account was not found.");

        var requestHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(resumeText)));

        await ExecuteGenerationAsync<ResumeImportResult>(
            accountId: account.Id,
            requestId: requestId,
            type: LibraryGenerationType.ImportResume,
            generateAsync: ct =>
                resumeImportGenerationService.GenerateAsync(resumeText, ct),
            applyAsync: async (start, result, metadata, ct) =>
            {
                ResumeImportAiDefinition.ValidateAiOutput(result);

                await resumeImportGenerationService.ApplyImportedResumeAsync(
                    account.Id,
                    start.OperationId,
                    start.LeaseToken,
                    result,
                    metadata,
                    ct);
            },
            requestHash: requestHash,
            cancellationToken: cancellationToken);
    }

    private static string ComputeRequestHash(LibraryGenerationType type, int? libraryBulletId = null, int? librarySummaryId = null)
    {
        var input = JsonSerializer.Serialize(new
        {
            Type = type,
            LibraryBulletId = libraryBulletId,
            LibrarySummaryId = librarySummaryId
        });

        var bytes = SHA256.HashData(Encoding.UTF8.GetBytes(input));

        return Convert.ToHexString(bytes);
    }


    private async Task ExecuteGenerationAsync<TOutput>(
    int accountId,
    Guid requestId,
    LibraryGenerationType type,
    Func<CancellationToken, Task<AiResult<TOutput>>> generateAsync,
    Func<
        LibraryGenerationStartResult,
        TOutput,
        AiMetaData,
        CancellationToken,
        Task> applyAsync,
    string? requestHash = null,
    CancellationToken cancellationToken = default)
    {
        requestHash ??= ComputeRequestHash(type);

        var start = await generationOperationService.StartGenerationAsync(
            accountId: accountId,
            requestId: requestId,
            requestHash: requestHash,
            type: type,
            cancellationToken: cancellationToken);

        if (start.Status == LibraryGenerationStatus.Completed)
        {
            return;
        }

        if (start.Status == LibraryGenerationStatus.Failed)
        {
            throw new InvalidOperationException(
                "This generation previously failed. Start a new request.");
        }

        if (start.LeaseToken == Guid.Empty)
        {
            throw new InvalidOperationException(
                "Library generation is already in progress.");
        }

        AiMetaData? aiMetaData = null;

        try
        {
            var aiResult = await generateAsync(cancellationToken);

            aiMetaData = aiResult.MetaData;

            await applyAsync(
                start,
                aiResult.Value,
                aiMetaData,
                cancellationToken);
        } catch (OperationCanceledException)
        {
            // Allow abandoned operations to expire.
            throw;
        } catch (Exception ex)
        {
            logger.LogError(
                ex,
                "Library generation failed for operation {OperationId}",
                start.OperationId);

            try
            {
                var failureMetaData = aiMetaData is null
                    ? null
                    : LibraryAiMetaDataMapper.Create(aiMetaData);

                await generationOperationService.FailGenerationAsync(
                    start.OperationId,
                    start.LeaseToken,
                    failureMetaData,
                    CancellationToken.None);
            } catch (Exception failureException)
            {
                logger.LogError(
                    failureException,
                    "Failed to mark library operation {OperationId} as failed",
                    start.OperationId);
            }

            throw;
        }
    }

    
}
