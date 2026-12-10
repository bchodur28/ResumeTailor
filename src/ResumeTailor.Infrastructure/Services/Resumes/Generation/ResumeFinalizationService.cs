using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using ResumeTailor.Application.Resumes.Generation.Interfaces;
using ResumeTailor.Infrastructure.Persistence;


namespace ResumeTailor.Infrastructure.Services.Resumes.Generation;

public sealed class ResumeFinalizationService(
    IServiceScopeFactory scopeFactory,
    IDbContextFactory<ResumeTailorDbContext> dbContextFactory)
    : IResumeFinalizationService
{
    private const int MaxAttempts = 3;

    public async Task<int> FinalizeAsync(int accountId, int reservationId, CancellationToken cancellationToken = default)
    {
        for (var attempt = 1; ; attempt++)
        {
            try
            {
                return await DbExecutionStrategy.ExecuteAsync(
                    dbContextFactory,
                    ct => FinalizeOnceAsync(accountId, reservationId, ct),
                    cancellationToken);
            } catch (DbUpdateConcurrencyException)
                  when (attempt < MaxAttempts)
            {
                // Retry with a fresh dependency injection scope.
            }
        }
    }

    private async Task<int> FinalizeOnceAsync(int accountId, int reservationId, CancellationToken cancellationToken)
    {
        await using var scope = scopeFactory.CreateAsyncScope();

        var finalizer = scope.ServiceProvider.GetRequiredService<IResumeFinalizer>();

        return await finalizer.FinalizeAsync(accountId, reservationId, cancellationToken);
    }
}
