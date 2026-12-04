namespace ResumeTailor.Application.Contracts.Resume;

public sealed record UpdateResumeRequest(
    string Name,
    string? Summary,
    IReadOnlyCollection<ResumeEducationRequest> Education,
    IReadOnlyCollection<ResumeExperienceRequest> Experiences,
    AppearanceRequest Appearance);
