using Azure.Core;
using Microsoft.EntityFrameworkCore;
using ResumeTailor.Application.Resumes.Generation.Interfaces;
using ResumeTailor.Domain.Resumes;

namespace ResumeTailor.Infrastructure.Persistence.Repositories.Resumes;

public class ResumeGenerationOperationRepository(ResumeTailorDbContext dbContext) : IResumeGenerationOperationRepository
{
    public async Task<ResumeGenerationOperation?> GetByReservationIdAsync(int reservationId, CancellationToken cancellationToken = default)
    {
        return await dbContext.ResumeGenerationOperations
            .SingleOrDefaultAsync(
                o => o.ReservationId == reservationId,
                cancellationToken);
    }

    public async Task<ResumeGenerationOperation?> GetByRequestIdAsync(int accountId, Guid requestId, CancellationToken cancellationToken = default)
    {
        return await dbContext.ResumeGenerationOperations
                .AsNoTracking()
                .SingleOrDefaultAsync(
                    o => o.AccountId == accountId && o.RequestId == requestId,
                    cancellationToken);
    }

    public void Add(ResumeGenerationOperation generationOperation)
    {
        dbContext.ResumeGenerationOperations.Add(generationOperation);
    }
}
