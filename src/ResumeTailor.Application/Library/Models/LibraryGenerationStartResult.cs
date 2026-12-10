using ResumeTailor.Domain.Library;

namespace ResumeTailor.Application.Library.Models;

public record LibraryGenerationStartResult(int OperationId, Guid LeaseToken, LibraryGenerationStatus Status);

