using ResumeTailor.Application.Contracts.Accounts;
using ResumeTailor.Domain.Common;

namespace ResumeTailor.Application.Contracts.Library;

public record LibraryHeaderResponse(
    int Id,
    string Email,
    string? PhoneNumber,
    string DisplayName,
    string Location,
    ResumeDateFormat DateFormat,
    IReadOnlyCollection<PersonalLinkResponse> PersonalLinks,
    IReadOnlyCollection<TitleResponse> Titles,
    IReadOnlyCollection<SkillResponse> Skills,
    IReadOnlyCollection<SkillCategoryResponse> SkillCategories,
    string? Summary);
