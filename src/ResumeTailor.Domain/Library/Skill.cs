using ResumeTailor.Domain.Common;

namespace ResumeTailor.Domain.Profile;

public sealed class Skill : Entity
{
    public int LibraryHeaderId { get; private set; }
    public string Value { get; private set; } = string.Empty;

    public int? CategoryId { get; private set; }
    public SkillCategory? Category { get; private set; }

    public Skill(string value, int? categoryId)
    {
        Value = value;
        CategoryId = categoryId;
    }

    public void Update(string value)
    {
        Value = value;
        MarkUpdated();
    }

    public void SetCategory(int? categoryId)
    {
        CategoryId = categoryId;
        MarkUpdated();
    }
}
