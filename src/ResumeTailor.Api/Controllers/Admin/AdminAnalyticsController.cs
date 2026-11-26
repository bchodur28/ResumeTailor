using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ResumeTailor.Application.Admin.Interfaces;

namespace ResumeTailor.Api.Controllers.Admin;

[ApiController]
[Route("api/admin/analytics")]
public class AdminAnalyticsController(IAdminAnalyticsService analyticsService) : AdminControllerBase
{
    [HttpGet("ai-usage")]
    public async Task<IActionResult> GetAiUsage([FromQuery] DateTime from, [FromQuery] DateTime to, CancellationToken cancellationToken)
    {
        var result = await analyticsService.GetAiUsageAsync(from, to, cancellationToken);

        return Ok(result);
    }
}
