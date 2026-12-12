using ResumeTailor.Application.Library.Generation.Import.Models;

namespace ResumeTailor.Application.Library.Management.Interfaces;

public interface ILibraryImportService
{
    Task ImportResumeAsync(string auth0UserId, Guid requestId, Stream stream, CancellationToken cancellationToken = default);
}
