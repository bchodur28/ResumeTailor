using ResumeTailor.Application.Contracts.Accounts;

namespace ResumeTailor.Application.Profile.Accounts.Interfaces;

public interface IAccountService
{
    Task<AccountResponse?> GetAccountByAuth0UserIdAsync(string auth0UserId, CancellationToken cancellationToken = default);
    Task<int> CreateAccountAsync(string auth0UserId, CancellationToken cancellationToken = default);
}
