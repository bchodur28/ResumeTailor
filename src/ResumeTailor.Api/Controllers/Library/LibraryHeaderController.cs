using Microsoft.AspNetCore.Mvc;
using ResumeTailor.Application.Contracts.Library;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Application.Library.Management.Interfaces;

namespace ResumeTailor.Api.Controllers.Library;

[Route("api/header")]
public class LibraryHeaderController(
    ILibraryHeaderService libraryHeaderService,
    ILibraryGeneratorService libraryGeneratorService
) : AuthenticatedControllerBase
{
    [HttpGet]
    public async Task<ActionResult<LibraryHeaderResponse>> GetLibraryHeaderAsync(CancellationToken cancellationToken)
    {
        var auth0User = GetAuth0UserId();

        var header = await libraryHeaderService.GetAsync(auth0User, cancellationToken);

        if (header is null)
        {
            return NotFound();
        }

        return Ok(header);
    }

    [HttpPost]
    public async Task<ActionResult> CreateLibraryHeaderAsync(LibraryHeaderRequest request, CancellationToken cancellationToken)
    {
        var auth0UserId = GetAuth0UserId();

        await libraryHeaderService.CreateAsync(auth0UserId, request, cancellationToken);
        return NoContent();
    }

    [HttpPut]
    public async Task<ActionResult> UpdateLibraryHeaderAsync(LibraryHeaderRequest request, CancellationToken cancellationToken)
    {
        var auth0UserId = GetAuth0UserId();

        await libraryHeaderService.UpdateAsync(auth0UserId, request, cancellationToken);
        return NoContent();
    }

    [HttpPost("generate-skills-with-categories")]
    public async Task<IActionResult> GenerateSkillsWithCategoriesAsync([FromBody] GenerateLibrarySkillsRequest request, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        await libraryGeneratorService.GenerateSkillsWithCategories(
            auth0UserId,
            request.RequestId,
            cancellationToken);

        return NoContent();
    }
}
