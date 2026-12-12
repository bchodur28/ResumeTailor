namespace ResumeTailor.Application.Library.Generation.Import.Models;

public record ImportedHeader(
    string? Email,
    string? PhoneNumber,
    string? DisplayName,
    string? Location,
    string? Title,
    IReadOnlyList<ImportedPersonalLink> PersonalLinks
);
