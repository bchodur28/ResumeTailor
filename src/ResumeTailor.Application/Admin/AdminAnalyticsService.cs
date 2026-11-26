using ResumeTailor.Application.Admin.Interfaces;
using ResumeTailor.Application.Contracts.Admin;


namespace ResumeTailor.Application.Admin;

public class AdminAnalyticsService(IAdminAnalyticsRepository analyticsRepository) : IAdminAnalyticsService
{
    public async Task<IReadOnlyList<AiUsageRecordResponse>> GetAiUsageAsync(DateTime from, DateTime to, CancellationToken cancellationToken = default)
    {
        return await analyticsRepository.GetAiUsageAsync(from, to, cancellationToken);
    }
}
