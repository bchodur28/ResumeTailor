namespace ResumeTailor.Application.Library.Generation.Skills.Models;

public record LibrarySkillsAiOutput(
    IReadOnlyCollection<LibrarySkillAiData> Skills,
    IReadOnlyCollection<LibrarySkillCategoryAiData> Categories);
