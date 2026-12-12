using ResumeTailor.Domain.Common;

namespace ResumeTailor.Domain.Accounts;

public sealed class Account : Entity
{
    public string Auth0UserId { get; private set; } = string.Empty;

    public AccountRole Role { get; private set; } = AccountRole.User;
    public AccountPlan Plan { get; private set; } = AccountPlan.Free;

    public CreditWallet CreditWallet { get; private set; } = null!;

    private Account() { }

    public Account(string auth0UserId)
    {
        Auth0UserId = auth0UserId;
        
        CreditWallet = new CreditWallet(this);
    }

}
