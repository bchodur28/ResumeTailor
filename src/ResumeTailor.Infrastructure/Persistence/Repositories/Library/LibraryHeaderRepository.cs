using Microsoft.EntityFrameworkCore;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Domain.Library;


namespace ResumeTailor.Infrastructure.Persistence.Repositories.Library;

public class LibraryHeaderRepository(ResumeTailorDbContext dbContext) : ILibraryHeaderRepository
{
    public async Task<LibraryHeader?> GetByAccountIdAsync(int accountId, CancellationToken cancellationToken = default)
    {
        return await dbContext.LibraryHeaders
            .AsNoTracking()
            .AsSplitQuery()
            .Include(h => h.Titles)
            .Include(h => h.PersonalLinks)
            .Include(h => h.Skills)
            .Include(h => h.SkillCategories)
            .FirstOrDefaultAsync(h => h.AccountId == accountId, cancellationToken);

    }

    public async Task<LibraryHeader?> GetByAccountIdForUpdatingAsync(int accountId, CancellationToken cancellationToken = default)
    {
        return await dbContext.LibraryHeaders
            .AsSplitQuery()
            .Include(h => h.Titles)
            .Include(h => h.PersonalLinks)
            .Include(h => h.Skills)
            .Include(h => h.SkillCategories)
            .FirstOrDefaultAsync(h => h.AccountId == accountId, cancellationToken);
    }

    public async Task<string?> GetSummaryByAccountIdAsync(int accountId, CancellationToken cancellationToken = default)
    {
        return await dbContext.LibraryHeaders
            .Where(l => l.AccountId == accountId)
            .Select(l => l.Summary)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public void Add(LibraryHeader libraryHeader)
    {
        dbContext.LibraryHeaders.Add(libraryHeader);
    }

    public async Task SaveAsync(CancellationToken cancellationToken = default)
    {
        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
