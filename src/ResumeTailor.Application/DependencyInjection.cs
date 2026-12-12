using Microsoft.Extensions.DependencyInjection;
using ResumeTailor.Application.Admin;
using ResumeTailor.Application.Admin.Interfaces;
using ResumeTailor.Application.Extraction;
using ResumeTailor.Application.Extraction.Interfaces;
using ResumeTailor.Application.GeneratedResumes.Management.Interfaces;
using ResumeTailor.Application.Library.Generation;
using ResumeTailor.Application.Library.Generation.BulletRewrite;
using ResumeTailor.Application.Library.Generation.Import;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Application.Library.Generation.Skills;
using ResumeTailor.Application.Library.Management;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Application.Profile.Accounts;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using ResumeTailor.Application.Profile.Education;
using ResumeTailor.Application.Profile.Education.Interfaces;
using ResumeTailor.Application.Resumes.Generation;
using ResumeTailor.Application.Resumes.Generation.Interfaces;
using ResumeTailor.Application.Resumes.Management;
using ResumeTailor.Application.Resumes.Management.Interfaces;

namespace ResumeTailor.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<ISiteExtractionDefinitionService, SiteExtractionDefinitionService>();
        services.AddScoped<IFieldExtractionDefinitionService, FieldExtractionDefinitionService>();
        services.AddScoped<IFieldPatternService, FieldPatternService>();
        services.AddScoped<IResumeManagementService, ResumeManagementService>();
        services.AddScoped<IResumeGenerator, ResumeGeneratorService>();
        services.AddScoped<IAccountService, AccountService>();
        services.AddScoped<IEducationService, EducationService>();
        services.AddScoped<IResumeUpdater, ResumeUpdater>();
        services.AddScoped<IResumeCreator, ResumeCreator>();
        services.AddScoped<ILibraryExperienceService, LibraryExperienceService>();
        services.AddScoped<IAdminAnalyticsService, AdminAnalyticsService>();
        services.AddScoped<IGenerationEligibilityService, GenerationEligibilityService>();
        services.AddScoped<ILibraryGeneratorService, LibraryGeneratorService>();
        services.AddScoped<SkillsGenerationService>();
        services.AddScoped<BulletRewriteService>();
        services.AddScoped<ResumeImportGenerationService>();
        services.AddScoped<ILibraryImportService, LibraryImportService>();
        services.AddScoped<ILibraryHeaderService, LibraryHeaderService>();

        return services;
    }
}
