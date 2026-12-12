namespace ResumeTailor.Application.Contracts.Library;

public sealed record PersonalLinkRequest(int? Id, string DisplayName, string Url);
