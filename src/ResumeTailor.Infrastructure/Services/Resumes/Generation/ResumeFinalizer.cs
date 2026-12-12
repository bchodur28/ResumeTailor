using Microsoft.Extensions.DependencyInjection;
using ResumeTailor.Application.Common.Interfaces;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using ResumeTailor.Application.Resumes.Generation.Interfaces;
using ResumeTailor.Application.Resumes.Generation.Models;
using ResumeTailor.Domain.Accounts;
using ResumeTailor.Domain.Resumes;
using System.Text.Json;

namespace ResumeTailor.Infrastructure.Services.Resumes.Generation;

public sealed class ResumeFinalizer(
    IServiceScopeFactory scopeFactory,
    IUnitOfWork unitOfWork,
    ICreditWalletRepository walletRepository,
    ICreditReservationRepository reservationRepository,
    IResumeGenerationOperationRepository operationRepository,
    IResumeCreator resumeCreator)
    : IResumeFinalizer
{

    public async Task<int> FinalizeAsync(int accountId, int reservationId, CancellationToken cancellationToken)
    {
        var commitAttempted = false;

        try
        {
            await using var transaction = await unitOfWork.BeginTransactionAsync(cancellationToken);

            var reservation = await reservationRepository.GetByIdAsync(reservationId, cancellationToken)
                ?? throw new InvalidOperationException("Reservation not found.");

            var operation = await operationRepository.GetByReservationIdAsync(reservationId, cancellationToken)
                ?? throw new InvalidOperationException("Generation operation not found.");

            if (operation.AccountId != accountId || operation.ReservationId != reservation.Id)
            {
                throw new InvalidOperationException("Generation operation does not match the account or reservation.");
            }

            // Prevent duplicate finalization.
            if (reservation.Status == CreditReservationStatus.Completed)
            {
                if (operation.Status != ResumeGenerationStatus.Completed || operation.ResumeId != reservation.ResumeId)
                {
                    throw new InvalidOperationException("Reservation and generation operation are inconsistent.");
                }

                return reservation.ResumeId
                    ?? throw new InvalidOperationException("Completed reservation has no resume.");
            }

            if (reservation.Status != CreditReservationStatus.Pending || operation.Status != ResumeGenerationStatus.ReadyToFinalize)
            {
                throw new InvalidOperationException("Generation operation is not ready to finalize.");
            }

            var wallet = await walletRepository.GetByAccountIdAsync(accountId, cancellationToken)
                ?? throw new DirectoryNotFoundException("Wallet not found.");

            if (reservation.WalletId != wallet.Id)
            {
                throw new InvalidOperationException("Reservation does not belong to this wallet.");
            }

            // Retrieve the saved generation data.
            if (string.IsNullOrWhiteSpace(operation.AiResultJson))
            {
                throw new InvalidOperationException("Generation operation has no saved AI result.");
            }

            var payload = JsonSerializer.Deserialize<ResumeFinalizationPayload>(operation.AiResultJson)
                ?? throw new InvalidOperationException("Could not deserialize resume finalization payload.");

            // Create the resume using the restored data.
            var resumeId = await resumeCreator.CreateResumeAsync(
                accountId,
                payload.AiResult,
                payload.ResolvedExperiences,
                payload.ResumeSummary,
                payload.AiSummary,
                cancellationToken);

            wallet.SpendReservedCreditsForResume(amount: reservation.Amount, resumeId: resumeId);

            reservation.Complete(resumeId);
            operation.Complete(resumeId);

            await unitOfWork.SaveChangesAsync(cancellationToken);

            commitAttempted = true;

            await transaction.CommitAsync(cancellationToken);

            return resumeId;
        } catch (Exception) when (commitAttempted)
        {
            // The commit may have succeeded even if confirmation failed.
            int? completedResumeId = null;

            try
            {
                using var verificationCts =
                    new CancellationTokenSource(TimeSpan.FromSeconds(10));

                completedResumeId = await GetCompletedResumeIdAsync(
                    reservationId,
                    verificationCts.Token);
            } catch
            {
                // Verification also failed.
                // Preserve the original exception.
            }

            if (completedResumeId.HasValue)
            {
                return completedResumeId.Value;
            }

            // Outcome is not confirmed. Do not release credits here.
            throw;
        }
    }

    private async Task<int?> GetCompletedResumeIdAsync(int reservationId, CancellationToken cancellationToken)
    {
        await using var scope = scopeFactory.CreateAsyncScope();

        var reservationRepository = scope.ServiceProvider
            .GetRequiredService<ICreditReservationRepository>();

        return await reservationRepository.GetCompletedResumeIdAsync(
            reservationId,
            cancellationToken);
    }
}
