namespace ResumeTailor.Application.Resumes.Generation.Models;

public sealed record GenerationEligibilityData(
    int AvailableCredits,
    int ExperienceCount,
    int BulletCount,
    bool HasExperienceWithMultipleBullets);
