using ResumeTailor.Domain.Common;


namespace ResumeTailor.Domain.Library;

public class LibraryGenerationOperation : Entity
{
    public int AccountId { get; private set; }

    public Guid RequestId { get; private set; }
    public string RequestHash { get; private set; } = string.Empty;

    public LibraryGenerationType Type { get; private set; }
    public LibraryGenerationStatus Status { get; private set; }

    public int? LibraryBulletId { get; private set; }
    public int? LibrarySummaryId { get; private set; }

    public Guid LeaseToken { get; private set; }
    public DateTime LeaseExpiresAt { get; private set; }

    public LibraryAiMetaData? AiMetaData { get; private set; }

    private LibraryGenerationOperation() { }

    public LibraryGenerationOperation(
        int accountId,
        Guid requestId,
        string requestHash,
        LibraryGenerationType type,
        Guid leaseToken,
        DateTime leaseExpiresAt,
        int? libraryBulletId = null,
        int? librarySummaryId = null)
    {
        AccountId = accountId;
        RequestId = requestId;
        RequestHash = requestHash;
        Type = type;
        LeaseToken = leaseToken;
        LeaseExpiresAt = leaseExpiresAt;
        LibraryBulletId = libraryBulletId;
        LibrarySummaryId = librarySummaryId;
        Status = LibraryGenerationStatus.Generating;
    }

    public void Complete(Guid leaseToken, LibraryAiMetaData aiMetaData)
    {
        if (Status != LibraryGenerationStatus.Generating || LeaseToken != leaseToken)
        {
            throw new InvalidOperationException("Generation operation is no longer owned by this worker.");
        }

        AiMetaData = aiMetaData
            ?? throw new ArgumentNullException(nameof(aiMetaData));

        Status = LibraryGenerationStatus.Completed;

        MarkUpdated();
    }

    public void Fail(Guid leaseToken, LibraryAiMetaData? aiMetaData = null)
    {
        if (Status != LibraryGenerationStatus.Generating)
        {
            throw new InvalidOperationException("Only generating operations can be failed.");
        }

        if (LeaseToken != leaseToken)
        {
            throw new InvalidOperationException("Generation operation is not owned by this worker.");
        }

        AiMetaData = aiMetaData;
        Status = LibraryGenerationStatus.Failed;

        MarkUpdated();
    }
}
