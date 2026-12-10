

namespace ResumeTailor.Application.Library.Models;

public record LibrarySkillsAiInput(
    string ExperienceContent,
    IReadOnlyCollection<LibrarySkillAiData> Skills,
    IReadOnlyCollection<LibrarySkillCategoryAiData> Categories);
