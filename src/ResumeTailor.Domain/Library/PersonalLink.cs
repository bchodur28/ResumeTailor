using ResumeTailor.Domain.Common;

namespace ResumeTailor.Domain.Profile;

public sealed class PersonalLink : Entity
{
    public int LibraryHeaderId { get; private set; }

    public string DisplayName { get; private set; } = string.Empty;
    public string Url { get; private set; } = string.Empty;

    public PersonalLink(string displayName, string url)
    {
        DisplayName = displayName;
        Url = url;
    }

    public void Update(string displayName, string url)
    {
        DisplayName = displayName;
        Url = url;
        MarkUpdated();
    }
}
