using Microsoft.AspNetCore.Mvc;
using ResumeTailor.Application.Contracts.Accounts;
using ResumeTailor.Application.Profile.Accounts.Interfaces;

namespace ResumeTailor.Api.Controllers.Profile
{

    [Route("api/accounts")]
    public class AccountController(IAccountService accountService) : AuthenticatedControllerBase
    {
        [HttpGet("me", Name = "GetCurrentAccount")]
        public async Task<ActionResult<AccountResponse>> GetCurrentAccountAsync(CancellationToken cancellationToken = default)
        {
            var auth0UserId = GetAuth0UserId();

            var account = await accountService.GetAccountByAuth0UserIdAsync(
                auth0UserId,
                cancellationToken);

            if (account is null)
            {
                return NotFound();
            }

            return Ok(account);
        }

        [HttpPost]
        public async Task<ActionResult> CreateAccountAsync(CancellationToken cancellationToken = default)
        {
            var auth0UserId = GetAuth0UserId();

            var id = await accountService.CreateAccountAsync(auth0UserId, cancellationToken);
            return CreatedAtRoute("GetAccountByAuth0UserId", new { auth0UserId }, id);
        }
    }
}
