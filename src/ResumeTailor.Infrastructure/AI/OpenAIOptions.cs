

namespace ResumeTailor.Infrastructure.AI;

public sealed class OpenAIOptions
{
    public const string SectionName = "OpenAI";

    public required string Model { get; init; }

    public decimal InputCostPerMillionTokens { get; set; }

    public decimal OutputCostPerMillionTokens { get; set; }

    public decimal CachedInputCostPerMillionTokens { get; set; }
}
