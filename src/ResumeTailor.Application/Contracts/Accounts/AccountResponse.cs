using ResumeTailor.Application.Contracts.Accounts;
using ResumeTailor.Domain.Common;
using ResumeTailor.Domain.Profile;

namespace ResumeTailor.Application.Contracts.Accounts;

public sealed record AccountResponse(
    int Id,
    string Auth0UserId,
    string Email,
    string? PhoneNumber,
    string DisplayName,
    string Location,
    ResumeDateFormat DateFormat,
    IReadOnlyCollection<PersonalLinkResponse> PersonalLinks,
    IReadOnlyCollection<TitleResponse> Titles,
    IReadOnlyCollection<SkillResponse> Skills,
    IReadOnlyCollection<SkillCategoryResponse> SkillCategories,
    string? Summary,
    CreditWalletResponse CreditWallet,
    AccountPlan Plan
    );

