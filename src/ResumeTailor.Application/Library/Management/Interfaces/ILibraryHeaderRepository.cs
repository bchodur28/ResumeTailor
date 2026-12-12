using ResumeTailor.Domain.Library;

namespace ResumeTailor.Application.Library.Management.Interfaces;

public interface ILibraryHeaderRepository
{
    Task<LibraryHeader?> GetByAccountIdAsync(int accountId, CancellationToken cancellationToken = default);
    Task<LibraryHeader?> GetByAccountIdForUpdatingAsync(int accountId, CancellationToken cancellationToken = default);
    Task<string?> GetSummaryByAccountIdAsync(int accountId, CancellationToken cancellationToken = default);

    void Add(LibraryHeader libraryHeader);

    Task SaveAsync(CancellationToken cancellationToken = default);
}
