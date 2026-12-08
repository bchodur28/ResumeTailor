using Microsoft.EntityFrameworkCore;

namespace ResumeTailor.Infrastructure.Persistence;

internal static class DbExecutionStrategy
{
    public static async Task<T> ExecuteAsync<T>(
        IDbContextFactory<ResumeTailorDbContext> dbContextFactory,
        Func<CancellationToken, Task<T>> operation,
        CancellationToken cancellationToken)
    {
        await using var strategyContext =
            await dbContextFactory.CreateDbContextAsync(cancellationToken);

        var strategy = strategyContext.Database.CreateExecutionStrategy();

        return await strategy.ExecuteAsync<T>(
            operation,
            cancellationToken);
    }

    public static async Task ExecuteAsync(
        IDbContextFactory<ResumeTailorDbContext> dbContextFactory,
        Func<CancellationToken, Task> operation,
        CancellationToken cancellationToken)
    {
        await ExecuteAsync(
            dbContextFactory,
            async ct =>
            {
                await operation(ct);
                return true;
            },
            cancellationToken);
    }
}
