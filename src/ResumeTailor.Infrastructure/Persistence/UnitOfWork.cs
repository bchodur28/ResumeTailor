using Microsoft.EntityFrameworkCore;
using ResumeTailor.Application.Common.Interfaces;
using IsolationLevel = System.Data.IsolationLevel;

namespace ResumeTailor.Infrastructure.Persistence;

public class UnitOfWork(ResumeTailorDbContext dbContext) : IUnitOfWork
{
    public async Task<IDbTransaction> BeginTransactionAsync( CancellationToken cancellationToken = default)
    {
        var transaction = await dbContext.Database
            .BeginTransactionAsync(cancellationToken);

        return new EfDbTransaction(transaction);
    }

    public async Task<IDbTransaction> BeginTransactionAsync(IsolationLevel isolationLevel, CancellationToken cancellationToken = default)
    {
        var transaction = await dbContext.Database
            .BeginTransactionAsync(isolationLevel, cancellationToken);

        return new EfDbTransaction(transaction);
    }

    public async Task ExecuteWithRetryAsync(Func<CancellationToken, Task> operation, CancellationToken cancellationToken = default)
    {
        var strategy = dbContext.Database
            .CreateExecutionStrategy();

        await strategy.ExecuteAsync(
            operation,
            cancellationToken);
    }

    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return dbContext.SaveChangesAsync(cancellationToken);
    }
}
