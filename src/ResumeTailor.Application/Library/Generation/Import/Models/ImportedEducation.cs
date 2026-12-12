using ResumeTailor.Domain.Profile;

namespace ResumeTailor.Application.Library.Generation.Import.Models;

public record ImportedEducation(
    EducationType Type,
    string? InstitutionName,
    string? Qualification,
    string? FieldOfStudy,
    decimal? Gpa,
    string? Location,
    DateOnly? Started,
    DateOnly? Ended
);
