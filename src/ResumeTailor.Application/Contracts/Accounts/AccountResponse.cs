using ResumeTailor.Domain.Accounts;

namespace ResumeTailor.Application.Contracts.Accounts;

public sealed record AccountResponse(
    int Id,
    string Auth0UserId,
    CreditWalletResponse CreditWallet,
    AccountPlan Plan,
    AccountRole Role
    );

