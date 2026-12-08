

using ResumeTailor.Application.Resumes.Generation.Models;

namespace ResumeTailor.Application.Resumes.Generation;

public static class GenerationEligibilityRules
{
    public const int MinimumRequiredExperiences = 1;
    public const int MinimumRequiredBullets = 2;

    public static GenerationEligibilityReason? EvaluateLibrary(int experienceCount, int bulletCount)
    {
        if (experienceCount < MinimumRequiredExperiences)
        {
            return GenerationEligibilityReason.NoExperiences;
        }

        if (bulletCount < MinimumRequiredBullets)
        {
            return GenerationEligibilityReason.InsufficientBullets;
        }

        return null;
    }
}
