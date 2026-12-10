using ResumeTailor.Domain.Common;

namespace ResumeTailor.Domain.Profile;

public sealed class Account : Entity
{
    public string Auth0UserId { get; private set; } = string.Empty;

    public AccountRole Role { get; private set; } = AccountRole.User;
    public AccountPlan Plan { get; private set; } = AccountPlan.Free;

    public CreditWallet CreditWallet { get; private set; } = null!;

    public string Email { get; private set; } = string.Empty;
    public string DisplayName { get; private set; } = string.Empty;
    public string? PhoneNumber { get; private set; }
    public string Location { get; private set; } = string.Empty;

    public string? Summary { get; private set; } = string.Empty;

    public ResumeDateFormat DateFormat { get; set; } = ResumeDateFormat.MMM_YYYY;

    private readonly List<PersonalLink> _personalLinks = [];
    public IReadOnlyCollection<PersonalLink> PersonalLinks => _personalLinks.AsReadOnly();

    private readonly List<Title> _titles = [];
    public IReadOnlyCollection<Title> Titles => _titles.AsReadOnly();

    private readonly List<Skill> _skills = [];
    public IReadOnlyCollection<Skill> Skills => _skills.AsReadOnly();

    private readonly List<SkillCategory> _skillCategories = [];
    public IReadOnlyCollection<SkillCategory> SkillCategories => _skillCategories.AsReadOnly();

    private Account() { }

    public Account(string auth0UserId, string email, string? phoneNumber, string displayName, string location, ResumeDateFormat dateFormat, string? summary)
    {
        Auth0UserId = auth0UserId;
        Email = email;
        PhoneNumber = phoneNumber;
        DisplayName = displayName;
        Location = location;
        DateFormat = dateFormat;
        Summary = summary;
        CreditWallet = new CreditWallet(this);
    }

    public void Update(string email, string? phoneNumber, string displayName, string location, ResumeDateFormat dateFormat, string? summary)
    {
        Email = email;
        PhoneNumber = phoneNumber;
        DisplayName = displayName;
        Location = location;
        DateFormat = dateFormat;
        Summary = summary;
        MarkUpdated();
    }

    public void AddPersonalLink(string value, string url)
    {
        var personalLink = new PersonalLink(value, url);
        _personalLinks.Add(personalLink);
    }

    public void AddTitle(string value, bool isPrimary)
    {
        var title = new Title(value, isPrimary);
        _titles.Add(title);
    }

    public void AddSkillCategory(string value)
    {
        _skillCategories.Add(new SkillCategory(value));
        MarkUpdated();
    }

    public void RemoveSkillCategory(int categoryId)
    {
        var category = _skillCategories.SingleOrDefault(x => x.Id == categoryId)
            ?? throw new InvalidOperationException("Skill category not found.");

        foreach (var skill in _skills.Where(x => x.CategoryId == categoryId))
        {
            skill.SetCategory(null);
        }

        _skillCategories.Remove(category);

        MarkUpdated();
    }

    public void SetSkillCategory(int skillId, int? categoryId)
    {
        var skill = _skills.SingleOrDefault(x => x.Id == skillId)
            ?? throw new InvalidOperationException("Skill not found.");

        ValidateSkillCategory(categoryId);

        if (skill.CategoryId == categoryId)
        {
            return;
        }

        skill.SetCategory(categoryId);

        MarkUpdated();
    }

    public void AddSkill(string value, int? categoryId = null)
    {
        ValidateSkillCategory(categoryId);

        _skills.Add(new Skill(value, categoryId));

        MarkUpdated();
    }

    private void ValidateSkillCategory(int? categoryId)
    {
        if (categoryId.HasValue &&
            !_skillCategories.Any(x => x.Id == categoryId.Value))
        {
            throw new InvalidOperationException("Skill category not found.");
        }
    }

    public void RemovePersonalLink(PersonalLink personalLink)
    {
        _personalLinks.Remove(personalLink);
    }

    public void RemoveTitle(Title title)
    {
        _titles.Remove(title);
    }

    public void RemoveSkill(Skill skill)
    {
        _skills.Remove(skill);
    }
}
