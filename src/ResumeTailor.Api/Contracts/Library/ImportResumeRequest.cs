namespace ResumeTailor.Application.Contracts.Resume
{
    public record ImportResumeRequest(IFormFile File, Guid RequestId);
}
