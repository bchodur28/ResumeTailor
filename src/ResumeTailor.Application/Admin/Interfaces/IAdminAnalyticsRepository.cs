using ResumeTailor.Application.Contracts.Admin;

namespace ResumeTailor.Application.Admin.Interfaces;

public interface IAdminAnalyticsRepository
{
    Task<IReadOnlyList<AiUsageRecordResponse>> GetAiUsageAsync(DateTime from, DateTime to, CancellationToken cancellationToken = default);
}
