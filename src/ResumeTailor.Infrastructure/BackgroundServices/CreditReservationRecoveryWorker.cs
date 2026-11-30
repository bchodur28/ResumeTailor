using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ResumeTailor.Application.Common.Interfaces;

namespace ResumeTailor.Infrastructure.BackgroundServices
{
    public class CreditReservationRecoveryWorker(IServiceScopeFactory scopeFactory, ILogger<CreditReservationRecoveryWorker> logger, IConfiguration configuration) : BackgroundService
    {
        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            var intervalMinutes = configuration.GetValue<int>("CreditReservationRecovery:IntervalMinutes", 15);

            if (intervalMinutes <= 0)
            {
                throw new InvalidOperationException("Credit reservation recovery interval must be positive.");
            }

            logger.LogInformation("Credit reservation recovery worker started with an interval of {IntervalMinutes} minutes.", intervalMinutes);

            using var timer = new PeriodicTimer(TimeSpan.FromMinutes(intervalMinutes));

            while (await timer.WaitForNextTickAsync(stoppingToken))
            {
                try
                {
                    await using var scope = scopeFactory.CreateAsyncScope();

                    var recoveryService = scope.ServiceProvider
                        .GetRequiredService<ICreditReservationRecoveryService>();

                    await recoveryService.RecoverAsync(stoppingToken);
                } catch (OperationCanceledException)
                      when (stoppingToken.IsCancellationRequested)
                {
                    break;
                } catch (Exception ex)
                {
                    logger.LogError(ex, "Credit reservation recovery failed.");
                }
            }
        }
    }
}
