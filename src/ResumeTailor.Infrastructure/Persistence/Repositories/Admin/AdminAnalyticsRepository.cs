

using Microsoft.EntityFrameworkCore;
using ResumeTailor.Application.Admin.Interfaces;
using ResumeTailor.Application.Contracts.Admin;
using ResumeTailor.Domain.GeneratedResumes.AI;

namespace ResumeTailor.Infrastructure.Persistence.Repositories.Admin;

public class AdminAnalyticsRepository(ResumeTailorDbContext dbContext) : IAdminAnalyticsRepository
{
    public async Task<IReadOnlyList<AiUsageRecordResponse>> GetAiUsageAsync(DateTime from, DateTime to, CancellationToken cancellationToken = default)
    {
        return await dbContext.Set<ResumeAiMetaData>()
            .AsNoTracking()
            .Where(x => x.CreatedDate >= from &&
                        x.CreatedDate < to)
            .Select(x => new AiUsageRecordResponse(
                Model: x.Model,
                InputTokens: x.InputTokens,
                OutputTokens: x.OutputTokens,
                TotalTokens: x.TotalTokens,
                Cost: x.Cost,
                CreatedDate: x.CreatedDate))
            .ToListAsync(cancellationToken);
    }
}
