using ResumeTailor.Application.Resumes.Generation.Models;

namespace ResumeTailor.Application.Resumes.Generation.Exceptions;

public sealed class GenerationEligibilityException(string message) : Exception(message)
{
}
