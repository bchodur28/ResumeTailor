using ResumeTailor.Application.Contracts.Library;

namespace ResumeTailor.Application.Library.Management.Interfaces
{
    public interface ILibraryHeaderService
    {
        Task<LibraryHeaderResponse?> GetAsync(string auth0UserId, CancellationToken cancellationToken = default);
        Task CreateAsync(string auth0UserId, LibraryHeaderRequest request, CancellationToken cancellationToken = default);
        public Task UpdateAsync(string auth0UserId, LibraryHeaderRequest request, CancellationToken cancellationToken = default);
    }
}
