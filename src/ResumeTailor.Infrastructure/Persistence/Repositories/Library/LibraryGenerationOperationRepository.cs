using Microsoft.EntityFrameworkCore;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Domain.Library;

namespace ResumeTailor.Infrastructure.Persistence.Repositories.Profile;

internal class LibraryGenerationOperationRepository(ResumeTailorDbContext dbContext)
    : ILibraryGenerationOperationRepository
{
    public async Task<LibraryGenerationOperation?> GetExistingAsync(int accountId, Guid requestId, CancellationToken cancellationToken = default)
    {
        return await dbContext.LibraryGenerationOperations
            .AsNoTracking()
            .SingleOrDefaultAsync(
                x => x.AccountId == accountId &&
                     x.RequestId == requestId,
                cancellationToken);
    }

    public async Task<LibraryGenerationOperation?> GetByIdAsync(int operationId, CancellationToken cancellationToken = default)
    {
        return await dbContext.LibraryGenerationOperations
            .SingleOrDefaultAsync(
                x => x.Id == operationId,
                cancellationToken);
    }

    public async Task<int> ExpireOperationsAsync(int accountId, LibraryGenerationType type, CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;

        return await dbContext.LibraryGenerationOperations
            .Where(x =>
                x.AccountId == accountId &&
                x.Type == type &&
                x.Status == LibraryGenerationStatus.Generating &&
                x.LeaseExpiresAt <= now)
            .ExecuteUpdateAsync(setters => setters
                .SetProperty(
                    x => x.Status,
                    LibraryGenerationStatus.Failed),
                cancellationToken);
    }

    public void Add(LibraryGenerationOperation operation)
    {
        dbContext.LibraryGenerationOperations.Add(operation);
    }

    public async Task SaveAsync(
        CancellationToken cancellationToken = default)
    {
        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
