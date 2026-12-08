using ResumeTailor.Application.Resumes.Generation.Models;

namespace ResumeTailor.Application.Contracts.Resume;

public sealed record GenerationEligibilityResponse(
    bool CanGenerate,
    IReadOnlyCollection<GenerationEligibilityReason> Reasons,
    IReadOnlyCollection<GenerationRecommendation> Recommendations);
