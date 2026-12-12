using ResumeTailor.Domain.Library;

namespace ResumeTailor.Application.Library.Generation;

public record LibraryGenerationStartResult(int OperationId, Guid LeaseToken, LibraryGenerationStatus Status);

