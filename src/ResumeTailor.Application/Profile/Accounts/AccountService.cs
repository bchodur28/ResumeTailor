using ResumeTailor.Application.Common.Exceptions;
using ResumeTailor.Application.Contracts.Accounts;
using ResumeTailor.Application.Contracts.Library;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using ResumeTailor.Domain.Accounts;

namespace ResumeTailor.Application.Profile.Accounts;

public class AccountService(IAccountRepository accountRepository) : IAccountService
{
    //Accounts
    public async Task<AccountResponse?> GetAccountByAuth0UserIdAsync(string auth0UserId, CancellationToken cancellationToken = default)
    {
        var account = await accountRepository.GetAccountByAuth0UserIdAsync(auth0UserId, cancellationToken);

        return account is null
            ? null
            : MapAccountDomainToResponse(account);
    }

    public async Task<int> CreateAccountAsync(string auth0UserId, CancellationToken cancellationToken = default)
    {
        var account = new Account(auth0UserId);
        await accountRepository.CreateAccoutAsync(account, cancellationToken);
        await accountRepository.SaveAsync(cancellationToken);

        return account.Id;
    }

    private static AccountResponse MapAccountDomainToResponse(Account account)
    {
        return new AccountResponse(
            Id: account.Id,
            Auth0UserId: account.Auth0UserId,
            CreditWallet: new CreditWalletResponse(
                Id: account.CreditWallet.Id,
                AccountId: account.CreditWallet.AccountId,
                Balance: account.CreditWallet.Balance,
                ReservedCredits: account.CreditWallet.ReservedCredits,
                AvailableCredits: account.CreditWallet.AvailableCredits),
            Plan: account.Plan,
            Role: account.Role
        );
    }
}
