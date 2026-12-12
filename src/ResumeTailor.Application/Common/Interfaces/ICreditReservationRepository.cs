using ResumeTailor.Domain.Accounts;

namespace ResumeTailor.Application.Common.Interfaces;

public interface ICreditReservationRepository
{
    Task<CreditReservation?> GetByIdAsync(int reservationId, CancellationToken cancellationToken = default);

    Task<int?> GetCompletedResumeIdAsync(int reservationId, CancellationToken cancellationToken = default);

    public void Add(CreditReservation reservation);
}
