using Microsoft.EntityFrameworkCore;
using ResumeTailor.Application.Resumes.Generation.Interfaces;
using ResumeTailor.Application.Resumes.Generation.Models;

namespace ResumeTailor.Infrastructure.Persistence.Repositories.Resumes;

public class GenerationEligibilityRepository(ResumeTailorDbContext dbContext) : IGenerationEligibilityRepository
{
    public async Task<GenerationEligibilityData> GetEligibilityDataAsync(int accountId, CancellationToken cancellationToken = default)
    {
        return await dbContext.Accounts
            .AsNoTracking()
            .Where(account => account.Id == accountId)
            .Select(account => new GenerationEligibilityData(
                dbContext.CreditWallets
                    .Where(wallet => wallet.AccountId == account.Id)
                    .Select(wallet => (int?)wallet.Balance)
                    .SingleOrDefault() ?? 0,

                dbContext.LibraryExperiences
                    .Count(experience =>
                        experience.AccountId == account.Id &&
                        experience.ArchiveDate == null),

                dbContext.LibraryExperiences
                    .Where(experience =>
                        experience.AccountId == account.Id &&
                        experience.ArchiveDate == null)
                    .SelectMany(experience => experience.Bullets)
                    .Count(bullet =>
                        bullet.DeletedDate == null &&
                        !string.IsNullOrWhiteSpace(bullet.Value)),

                dbContext.LibraryExperiences
                    .Any(experience =>
                        experience.AccountId == account.Id &&
                        experience.ArchiveDate == null &&
                        experience.Bullets.Count(bullet =>
                            bullet.DeletedDate == null &&
                            !string.IsNullOrWhiteSpace(bullet.Value)) >= 2)
            ))
            .SingleAsync(cancellationToken);
    }
}
