using ResumeTailor.Domain.Common;

namespace ResumeTailor.Domain.Profile;

public sealed class SkillCategory : Entity
{
    public int LibraryHeaderId { get; private set; }
    public string Value { get; private set; } = string.Empty;

    public SkillCategory(string value)
    {
        Value = value;
    }

    public void Update(string value)
    {
        Value = value;
        MarkUpdated();
    }
}
