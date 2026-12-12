using ResumeTailor.Application.Common.Models;
using ResumeTailor.Application.Library.Generation.Import.Models;

namespace ResumeTailor.Application.Library.Generation.Import;

public static class ResumeImportAiDefinition
{
    public static AiContext CreateContext(string resumeText)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(resumeText);

        var prompt = $"""
            {ResumeImportPrompt.SystemPrompt}

            {ResumeImportPrompt.BuildUserPrompt(resumeText)}
            """;

        return new AiContext(prompt, ResumeImportSchema.Name, ResumeImportSchema.Schema);
    }

    public static void ValidateAiOutput(ResumeImportResult output)
    {
        ArgumentNullException.ThrowIfNull(output);

        if (output.Header is null ||
            output.Experiences is null ||
            output.Educations is null ||
            output.Skills is null)
        {
            throw new InvalidOperationException(
                "The imported resume contains an invalid structure.");
        }

        ValidateExperiences(output.Experiences);
        ValidateEducations(output.Educations);
        ValidateSkills(output.Skills);

        if (output.Experiences.Count == 0 &&
            output.Educations.Count == 0 &&
            !output.Skills.Any(category => category.Skills.Count > 0) &&
            string.IsNullOrWhiteSpace(output.Summary))
        {
            throw new InvalidOperationException(
                "No meaningful resume information was found.");
        }
    }

    private static void ValidateExperiences(
    IReadOnlyList<ImportedExperience> experiences)
    {
        foreach (var experience in experiences)
        {
            if (experience is null)
            {
                throw new InvalidOperationException(
                    "An imported experience is invalid.");
            }

            if (!Enum.IsDefined(experience.Type))
            {
                throw new InvalidOperationException(
                    "An imported experience has an invalid type.");
            }

            if (experience.StartDate.HasValue &&
                experience.EndDate.HasValue &&
                experience.StartDate > experience.EndDate)
            {
                throw new InvalidOperationException(
                    "An imported experience has an invalid date range.");
            }

            if (experience.Bullets is null)
            {
                throw new InvalidOperationException(
                    "An imported experience has an invalid bullet collection.");
            }
        }
    }

    private static void ValidateEducations(
    IReadOnlyList<ImportedEducation> educations)
    {
        foreach (var education in educations)
        {
            if (education is null)
            {
                throw new InvalidOperationException(
                    "An imported education entry is invalid.");
            }

            if (!Enum.IsDefined(education.Type))
            {
                throw new InvalidOperationException(
                    "An imported education entry has an invalid type.");
            }

            if (education.Started.HasValue &&
                education.Ended.HasValue &&
                education.Started > education.Ended)
            {
                throw new InvalidOperationException(
                    "An imported education entry has an invalid date range.");
            }

            if (education.Gpa is < 0)
            {
                throw new InvalidOperationException(
                    "An imported education entry has an invalid GPA.");
            }
        }
    }

    private static void ValidateSkills(
    IReadOnlyList<ImportedSkillCategory> categories)
    {
        foreach (var category in categories)
        {
            if (category is null || category.Skills is null)
            {
                throw new InvalidOperationException(
                    "An imported skill category is invalid.");
            }
        }
    }
}
