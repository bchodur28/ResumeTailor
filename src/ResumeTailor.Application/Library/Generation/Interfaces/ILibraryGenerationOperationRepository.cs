using ResumeTailor.Domain.Library;

namespace ResumeTailor.Application.Library.Generation.Interfaces;

public interface ILibraryGenerationOperationRepository
{
    Task<LibraryGenerationOperation?> GetExistingAsync(int accountId, Guid requestId, CancellationToken cancellationToken = default);

    Task<LibraryGenerationOperation?> GetByIdAsync(int operationId, CancellationToken cancellationToken = default);

    Task<int> ExpireOperationsAsync(int accountId, LibraryGenerationType type, CancellationToken cancellationToken = default);

    void Add(LibraryGenerationOperation operation);

    Task SaveAsync(CancellationToken cancellationToken = default);
}
