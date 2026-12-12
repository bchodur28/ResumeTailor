using Microsoft.AspNetCore.Mvc;
using ResumeTailor.Application.Contracts.Experiences;
using ResumeTailor.Application.Contracts.Resume;
using ResumeTailor.Application.Library.Management.Interfaces;
using System.Security.Claims;


namespace ResumeTailor.Api.Controllers.Library;

[Route("api/experiences")]
public class ExperienceController(ILibraryExperienceService service) : AuthenticatedControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<LibraryExperienceResponse>>> GetExperiencesAsync(CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        var experiences = await service.GetExperiencesAsync(auth0UserId, cancellationToken);
        return Ok(experiences);
    }

    [HttpGet("list-items")]
    public async Task<ActionResult<IReadOnlyCollection<ResumeSummaryResponse>>> GetExperienceListItemsAsync([FromQuery] bool archived = false, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        var listItems = await service.GetExperienceListItemsAsync(auth0UserId, archived, cancellationToken);
        return Ok(listItems);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<LibraryExperienceResponse>> GetExperienceAsync(int id, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        var experience = await service.GetExperienceAsync(auth0UserId, id, cancellationToken);
        return Ok(experience);
    }

    [HttpPost]
    public async Task<ActionResult<int>> CreateExperienceAsync(LibraryExperienceRequest request, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        var experienceId = await service.CreateExperienceAsync(auth0UserId, request, cancellationToken);
        return Ok(experienceId);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult> UpdateExperienceAsync(int id, LibraryExperienceRequest request, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        await service.UpdateExperienceAsync(auth0UserId, id, request, cancellationToken);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<ActionResult> DeleteExperienceAsync(int id, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        await service.DeleteExperienceAsync(auth0UserId, id, cancellationToken);
        return NoContent();
    }

    [HttpPatch("{id:int}/archive")]
    public async Task<IActionResult> ArchiveExperienceAsync(int id, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        await service.ArchiveExperienceAsync(auth0UserId, id, cancellationToken);
        return NoContent();
    }


    [HttpPatch("{id:int}/restore")]
    public async Task<IActionResult> RestoreExperienceAsync(int id, CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        await service.RestoreExperienceAsync(auth0UserId, id, cancellationToken);
        return NoContent();
    }

    [HttpPost("{id:int}/bullet-rewrite")]
    public async Task<IActionResult> RewriteBulletsForExpirement(CancellationToken cancellationToken = default)
    {
        var auth0UserId = GetAuth0UserId();

        return NoContent();
    }

    [HttpPost("import")]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(6 * 1024 * 1024)]
    public async Task<IActionResult> ImportResume(
    [FromForm] ImportResumeRequest request,
    [FromServices] ILibraryImportService libraryImportService,
    CancellationToken cancellationToken)
    {
        var auth0UserId = User.FindFirstValue(
            ClaimTypes.NameIdentifier);

        if (string.IsNullOrWhiteSpace(auth0UserId))
        {
            return Unauthorized();
        }

        if (request.RequestId == Guid.Empty)
        {
            return BadRequest("A valid request ID is required.");
        }

        var file = request.File;

        if (file is null || file.Length == 0)
        {
            return BadRequest("A PDF file is required.");
        }

        if (file.Length > 5 * 1024 * 1024)
        {
            return BadRequest("The file cannot exceed 5 MB.");
        }

        if (!string.Equals(
            Path.GetExtension(file.FileName),
            ".pdf",
            StringComparison.OrdinalIgnoreCase))
        {
            return BadRequest("Only PDF files are supported.");
        }

        using var stream = file.OpenReadStream();

        await libraryImportService.ImportResumeAsync(
            auth0UserId,
            request.RequestId,
            stream,
            cancellationToken);

        return NoContent();
    }
}
