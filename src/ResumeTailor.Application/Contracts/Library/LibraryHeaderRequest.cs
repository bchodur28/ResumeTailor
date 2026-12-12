using ResumeTailor.Domain.Common;

namespace ResumeTailor.Application.Contracts.Library;

public record LibraryHeaderRequest(
    string Email,
    string? PhoneNumber,
    string DisplayName,
    string Location,
    ResumeDateFormat DateFormat,
    IReadOnlyCollection<PersonalLinkRequest> PersonalLinks,
    IReadOnlyCollection<TitleRequest> Titles,
    IReadOnlyCollection<SkillRequest> Skills,
    IReadOnlyCollection<SkillCategoryRequest> SkillCategories,
    string? Summary);
