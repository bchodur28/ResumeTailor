using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using ResumeTailor.Application.Library.Generation;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Domain.Library;

namespace ResumeTailor.Infrastructure.Services.Library.Generation;

public class LibraryGenerationOperationService(
    IServiceScopeFactory scopeFactory)
    : ILibraryGenerationOperationService
{
    private const int LeaseDurationMinutes = 10;

    public async Task<LibraryGenerationStartResult> StartGenerationAsync(
        int accountId,
        Guid requestId,
        string requestHash,
        LibraryGenerationType type,
        int? libraryBulletId = null,
        int? librarySummaryId = null,
        CancellationToken cancellationToken = default)
    {
        if (requestId == Guid.Empty)
        {
            throw new ArgumentException("Request ID cannot be empty.", nameof(requestId));
        }

        if (string.IsNullOrWhiteSpace(requestHash) || requestHash.Length != 64)
        {
            throw new ArgumentException("Invalid request hash.", nameof(requestHash));
        }

        await using var scope = scopeFactory.CreateAsyncScope();

        var operationRepository = scope.ServiceProvider
            .GetRequiredService<ILibraryGenerationOperationRepository>();

        await operationRepository.ExpireOperationsAsync(accountId, type, cancellationToken);

        // Step 1: Check whether the request already exists.
        var existing = await operationRepository.GetExistingAsync(
            accountId,
            requestId,
            cancellationToken);

        if (existing is not null)
        {
            return ResolveExistingOperation(existing, requestHash);
        }



        // Step 2: Create a new generation operation.
        var leaseToken = Guid.NewGuid();
        var leaseExpiresAt = DateTime.UtcNow.AddMinutes(
            LeaseDurationMinutes);

        var operation = new LibraryGenerationOperation(
            accountId: accountId,
            requestId: requestId,
            requestHash: requestHash,
            type: type,
            leaseToken: leaseToken,
            leaseExpiresAt: leaseExpiresAt,
            libraryBulletId: libraryBulletId,
            librarySummaryId: librarySummaryId);

        operationRepository.Add(operation);

        try
        {
            // Step 3: Persist the operation before calling AI.
            await operationRepository.SaveAsync(cancellationToken);

            return new LibraryGenerationStartResult(
                operation.Id,
                operation.LeaseToken,
                operation.Status);
        } catch (DbUpdateException ex) when (IsUniqueConstraintViolation(ex))
        {
            // Another request may have created an operation
            // after our initial lookup.

            // Use a fresh scope because the previous context
            // still contains the failed insert.
            await using var retryScope = scopeFactory.CreateAsyncScope();

            var retryRepository = retryScope.ServiceProvider
                .GetRequiredService<ILibraryGenerationOperationRepository>();

            existing = await retryRepository.GetExistingAsync(
                accountId,
                requestId,
                cancellationToken);

            if (existing is not null)
            {
                return ResolveExistingOperation(existing, requestHash, leaseToken);
            }

            if (type == LibraryGenerationType.GenerateSkills)
            {
                throw new InvalidOperationException("Another skill generation conflicted with this request.", ex);
            }

            throw;
        }
    }

    public async Task FailGenerationAsync(
        int operationId,
        Guid leaseToken,
        LibraryAiMetaData? aiMetaData = null,
        CancellationToken cancellationToken = default)
    {
        await using var scope = scopeFactory.CreateAsyncScope();

        var operationRepository = scope.ServiceProvider
            .GetRequiredService<ILibraryGenerationOperationRepository>();

        var operation = await operationRepository.GetByIdAsync(
            operationId,
            cancellationToken)
            ?? throw new InvalidOperationException(
                "Library generation operation was not found.");

        if (operation.LeaseToken != leaseToken)
        {
            throw new InvalidOperationException(
                "Generation operation is not owned by this worker.");
        }

        // Do not overwrite an operation that has already finished.
        if (operation.Status is LibraryGenerationStatus.Completed
            or LibraryGenerationStatus.Failed)
        {
            return;
        }

        operation.Fail(leaseToken, aiMetaData);

        await operationRepository.SaveAsync(cancellationToken);
    }

    private static LibraryGenerationStartResult ResolveExistingOperation(
        LibraryGenerationOperation operation,
        string requestHash,
        Guid? attemptedLeaseToken = null)
    {
        if (!string.Equals(
            operation.RequestHash,
            requestHash,
            StringComparison.Ordinal))
        {
            throw new InvalidOperationException(
                "Request ID was already used with different parameters.");
        }

        var ownsOperation =
            operation.Status == LibraryGenerationStatus.Generating &&
            operation.LeaseToken == attemptedLeaseToken &&
            operation.LeaseExpiresAt > DateTime.UtcNow;

        return new LibraryGenerationStartResult(
            operation.Id,
            ownsOperation ? operation.LeaseToken : Guid.Empty,
            operation.Status);
    }

    private static bool IsUniqueConstraintViolation(
        DbUpdateException exception)
    {
        return exception.InnerException is SqlException
        {
            Number: 2601 or 2627
        };
    }
}
