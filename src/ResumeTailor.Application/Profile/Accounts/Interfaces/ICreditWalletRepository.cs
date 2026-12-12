

using ResumeTailor.Domain.Accounts;

namespace ResumeTailor.Application.Profile.Accounts.Interfaces;

public interface ICreditWalletRepository
{
    Task<CreditWallet?> GetByAccountIdAsync(int accountId, CancellationToken cancellationToken = default);
}
