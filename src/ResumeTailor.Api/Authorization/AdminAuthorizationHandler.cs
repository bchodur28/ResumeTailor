using Microsoft.AspNetCore.Authorization;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using System.Security.Claims;

namespace ResumeTailor.Api.Authorization;

public sealed class AdminAuthorizationHandler(IAccountRepository accountRepository) : AuthorizationHandler<AdminRequirement>
{
    protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context, AdminRequirement requirement)
    {
        if (context.User.Identity?.IsAuthenticated != true)
        {
            return;
        }

        var auth0UserId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(auth0UserId))
        {
            return;
        }

        var isAdmin = await accountRepository.IsAdminAsync(auth0UserId);

        if (isAdmin)
        {
            context.Succeed(requirement);
        }
    }
}
