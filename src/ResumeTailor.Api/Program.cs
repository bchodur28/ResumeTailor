using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using QuestPDF.Drawing;
using ResumeTailor.Api.Authorization;
using ResumeTailor.Api.ErrorHandling;
using ResumeTailor.Api.OpenApi;
using ResumeTailor.Application;
using ResumeTailor.Infrastructure;
using ResumeTailor.Infrastructure.BackgroundServices;
using Scalar.AspNetCore;
using Serilog;
using System.Text.Json;
using System.Text.Json.Serialization;


var builder = WebApplication.CreateBuilder(args);



builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = $"https://{builder.Configuration["Auth0:Domain"]}/";
        options.Audience = builder.Configuration["Auth0:Audience"];

        options.Events = new JwtBearerEvents
        {
            OnAuthenticationFailed = context =>
            {
                Console.WriteLine("AUTHENICATION FAILED");
                Console.WriteLine(context.Exception.ToString());

                return context.Response.WriteAsync("Invalid token.");
            },

            OnChallenge = context =>
            {
                Console.WriteLine("AUTHENTICATION CHALLENGE");
                Console.WriteLine($"Error: {context.Error}");
                Console.WriteLine($"Description: {context.ErrorDescription}");

                return Task.CompletedTask;
            },

            OnTokenValidated = context =>
            {
                Console.WriteLine("TOKEN VALIDATED");
                return Task.CompletedTask;
            }
        };
    });

builder.Services.AddScoped<IAuthorizationHandler, AdminAuthorizationHandler>();

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.AddRequirements(new AdminRequirement());
    });
});

builder.Services.AddInfrastructure(builder.Configuration);

var recoveryEnabled = builder.Configuration
    .GetValue<bool>("CreditReservationRecovery:Enabled");

if (recoveryEnabled)
{
    builder.Services.AddHostedService<CreditReservationRecoveryWorker>();
}

builder.Services.AddApplication();
builder.Services
    .AddControllers()
    .AddJsonOptions(options => {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter(JsonNamingPolicy.CamelCase));
    });

builder.Services.AddOpenApi(options => {
    options.AddDocumentTransformer<BearerSecuritySchemeTransformer>();
});

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

builder.Host.UseSerilog((context, services, configuration) =>
{
    configuration
        .MinimumLevel.Information()
        .MinimumLevel.Override("Microsoft.AspNetCore",
            Serilog.Events.LogEventLevel.Warning)
        .MinimumLevel.Override("Microsoft.EntityFrameworkCore.Database.Command",
            Serilog.Events.LogEventLevel.Warning)
        .Enrich.FromLogContext()
        .WriteTo.Console()
        .WriteTo.Debug()
        .WriteTo.File(
            Path.Combine(
                builder.Environment.ContentRootPath,
                "Logs",
                "log-.txt"),
            rollingInterval: RollingInterval.Day,
            retainedFileCountLimit: 14);
});

var app = builder.Build();

app.Logger.LogInformation(
    "Credit reservation recovery worker enabled: {Enabled}. Interval: {Interval} minutes.",
    recoveryEnabled,
    builder.Configuration.GetValue<int>(
        "CreditReservationRecovery:IntervalMinutes"));



app.UseExceptionHandler();

app.UseHttpsRedirection();

app.UseCors();

app.UseAuthentication();
app.UseAuthorization();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.MapControllers();

var fontsPath = Path.Combine(AppContext.BaseDirectory, "Fonts"
);

if (!Directory.Exists(fontsPath))
{
    throw new DirectoryNotFoundException($"PDF fonts directory not found: {fontsPath}");
}

FontManager.RegisterFontsFromDirectory(fontsPath);

app.Run();
