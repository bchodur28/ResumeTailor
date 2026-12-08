using ResumeTailor.Application.Contracts.Resume;

namespace ResumeTailor.Application.Resumes.Generation.Interfaces;

public interface IGenerationEligibilityService
{
    Task<GenerationEligibilityResponse> GetEligibilityAsync(string auth0UserId, CancellationToken cancellationToken = default);
}
