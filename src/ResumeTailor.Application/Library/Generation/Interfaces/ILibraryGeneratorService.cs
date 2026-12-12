using ResumeTailor.Application.Library.Generation.Import.Models;

namespace ResumeTailor.Application.Library.Generation.Interfaces;

public interface ILibraryGeneratorService
{
    Task GenerateSkillsWithCategories(string auth0UserId, Guid requestId, CancellationToken cancellationToken = default);
    Task RewriteBulletsForExperience(string auth0UserId, Guid requestId, CancellationToken cancellationToken = default);
    Task ImportResumeAsync(string auth0UserId, Guid requestId, string resumeText, CancellationToken cancellationToken = default);
}
