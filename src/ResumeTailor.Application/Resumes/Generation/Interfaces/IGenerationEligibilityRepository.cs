

using ResumeTailor.Application.Resumes.Generation.Models;

namespace ResumeTailor.Application.Resumes.Generation.Interfaces;

public interface IGenerationEligibilityRepository
{
    Task<GenerationEligibilityData> GetEligibilityDataAsync(int accountId, CancellationToken cancellationToken = default);
}
