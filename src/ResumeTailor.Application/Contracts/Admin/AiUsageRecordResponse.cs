namespace ResumeTailor.Application.Contracts.Admin;

public record AiUsageRecordResponse(string Model, int InputTokens, int OutputTokens, int TotalTokens, decimal Cost, DateTime CreatedDate);
