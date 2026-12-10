namespace ResumeTailor.Application.Library.Interfaces;

public interface ILibraryGeneratorService
{
    Task GenerateSkillsWithCategories(string auth0UserId, Guid requestId, CancellationToken cancellationToken = default);
}
