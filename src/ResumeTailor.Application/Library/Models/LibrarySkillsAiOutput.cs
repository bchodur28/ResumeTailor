

namespace ResumeTailor.Application.Library.Models;

public record LibrarySkillsAiOutput(
    IReadOnlyCollection<LibrarySkillAiData> Skills,
    IReadOnlyCollection<LibrarySkillCategoryAiData> Categories);
