namespace ResumeTailor.Application.Library.Generation.Import.Models;

public record ResumeImportResult(
    ImportedHeader Header,
    string? Summary,
    IReadOnlyList<ImportedSkillCategory> Skills,
    IReadOnlyList<ImportedExperience> Experiences,
    IReadOnlyList<ImportedEducation> Educations
    );
