using ResumeTailor.Application.Contracts.Resume;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using ResumeTailor.Application.Resumes.Generation.Interfaces;
using ResumeTailor.Application.Resumes.Generation.Models;

namespace ResumeTailor.Application.Resumes.Generation
{
    internal class GenerationEligibilityService(
        IAccountRepository accountRepository,
        IGenerationEligibilityRepository eligibilityRepository) : IGenerationEligibilityService
    {
        private const int RequiredCredits = 1;
        private const int MinimumRequiredBullets = 2;

        public async Task<GenerationEligibilityResponse> GetEligibilityAsync(string auth0UserId, CancellationToken cancellationToken = default)
        {
            var accountId = await accountRepository.GetAccountIdByAuth0UserAsync(auth0UserId, cancellationToken)
                ?? throw new DirectoryNotFoundException("Account was not found when checking generation eligibility.");

            var data = await eligibilityRepository
                .GetEligibilityDataAsync(accountId, cancellationToken);

            var reasons = new List<GenerationEligibilityReason>();
            var recommendations = new List<GenerationRecommendation>();

            if (data.AvailableCredits < RequiredCredits)
            {
                reasons.Add(GenerationEligibilityReason.InsufficientCredits);
            }

            var libraryReason = GenerationEligibilityRules.EvaluateLibrary(data.ExperienceCount, data.BulletCount);

            if (libraryReason.HasValue)
            {
                reasons.Add(libraryReason.Value);
            } else if (!data.HasExperienceWithMultipleBullets)
            {
                recommendations.Add(
                    GenerationRecommendation.AddMoreBulletsPerExperience);
            }

            return new GenerationEligibilityResponse(
                CanGenerate: reasons.Count == 0,
                Reasons: reasons,
                Recommendations: recommendations);
        }
    }
}
