using Microsoft.AspNetCore.Authorization;

namespace ResumeTailor.Api.Controllers.Admin;

[Authorize(Policy = "AdminOnly")]
public abstract class AdminControllerBase : AuthenticatedControllerBase
{
}
