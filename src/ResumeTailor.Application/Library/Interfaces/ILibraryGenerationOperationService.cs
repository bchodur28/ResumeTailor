using ResumeTailor.Application.Library.Models;
using ResumeTailor.Domain.Library;


namespace ResumeTailor.Application.Library.Interfaces;

public interface ILibraryGenerationOperationService
{
    Task<LibraryGenerationStartResult> StartGenerationAsync(
        int accountId,
        Guid requestId,
        string requestHash,
        LibraryGenerationType type,
        int? libraryBulletId = null,
        int? librarySummaryId = null,
        CancellationToken cancellationToken = default);

    Task FailGenerationAsync(
        int operationId,
        Guid leaseToken,
        LibraryAiMetaData? aiMetaData = null,
        CancellationToken cancellationToken = default);
}
