using ResumeTailor.Domain.Profile;

namespace ResumeTailor.Application.Library.Generation.Import.Models;

public record ImportedExperience(
    ExperienceType Type,
    string? Organization,
    string? Title,
    string? Location,
    DateOnly? StartDate,
    DateOnly? EndDate,
    string? Summary,
    IReadOnlyList<string> Bullets
);
