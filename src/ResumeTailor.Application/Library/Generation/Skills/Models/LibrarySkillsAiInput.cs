namespace ResumeTailor.Application.Library.Generation.Skills.Models;

public record LibrarySkillsAiInput(
    string ExperienceContent,
    IReadOnlyCollection<LibrarySkillAiData> Skills,
    IReadOnlyCollection<LibrarySkillCategoryAiData> Categories);
