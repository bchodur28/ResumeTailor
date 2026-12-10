namespace ResumeTailor.Application.Resumes.Generation.Interfaces;

public interface IResumeFinalizer
{
    Task<int> FinalizeAsync(int accountId, int reservationId, CancellationToken cancellationToken);
}
