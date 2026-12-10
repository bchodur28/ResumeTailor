using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using ResumeTailor.Application.Common.Exceptions;
using ResumeTailor.Application.Resumes.Generation.Exceptions;
using ResumeTailor.Domain.Common.Exceptions;

namespace ResumeTailor.Api.ErrorHandling;

public sealed class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        switch (exception)
        {
            case NotFoundException ex:
                httpContext.Response.StatusCode = StatusCodes.Status404NotFound;
                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status404NotFound,
                    Title = "Resource not found",
                    Detail = ex.Message

                }, cancellationToken);
                return true;
            case ExperienceInUseException ex:
                httpContext.Response.StatusCode = StatusCodes.Status409Conflict;
                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status409Conflict,
                    Title = "Experience is in use",
                    Detail = ex.Message
                }, cancellationToken);
                return true;
            case EducationInUseException ex:
                httpContext.Response.StatusCode = StatusCodes.Status409Conflict;
                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status409Conflict,
                    Title = "Education is in use",
                    Detail = ex.Message
                }, cancellationToken);
                return true;
            case UnauthorizedAccessException ex:
                httpContext.Response.StatusCode = StatusCodes.Status401Unauthorized;

                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status401Unauthorized,
                    Title = "Unauthorized",
                    Detail = ex.Message
                }, cancellationToken);

                return true;
            case GenerationEligibilityException ex:
                httpContext.Response.StatusCode = StatusCodes.Status409Conflict;

                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status409Conflict,
                    Title = "Generation eligibility failed",
                    Detail = ex.Message
                }, cancellationToken);

                return true;
            case ForbiddenException ex:
                httpContext.Response.StatusCode = StatusCodes.Status403Forbidden;

                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status403Forbidden,
                    Title = "Forbidden",
                    Detail = ex.Message
                }, cancellationToken);

                return true;
            default:
                logger.LogError(
                    exception,
                    "An unexpected error occurred while processing {Method} {Path}. TraceId: {TraceId}",
                    httpContext.Request.Method,
                    httpContext.Request.Path,
                    httpContext.TraceIdentifier);


                httpContext.Response.StatusCode = StatusCodes.Status500InternalServerError;

                await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
                {
                    Status = StatusCodes.Status500InternalServerError,
                    Title = "An unexpected error occurred",
                    Detail = "The request could not be completed"
                }, cancellationToken);
                return true;
        }
    }
}
