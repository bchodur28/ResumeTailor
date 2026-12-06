using ResumeTailor.Domain.Common;

namespace ResumeTailor.Domain.Resumes.ResumeAppearance;

public sealed class ResumeAppearance : Entity
{
    public int ResumeId { get; private set; }
    public int TitleFontSize { get; private set; } = 18;
    public int SectionHeaderFontSize { get; private set; } = 14;
    public int MainBodyFontSize { get; private set; } = 10;
    public string FontFamily { get; private set; } = "Carlito, sans-serif";
    public string FontColor { get; private set; } = "#1a2e5b";
    public AlignmentType TopHeaderAlignment { get; private set; } = AlignmentType.Center;
    public bool HideCertificationIssuer { get; private set; }
    public bool HideSkills { get; private set; }
    public bool UseSkillCategories { get; private set; }
    public bool ShowMainSummary { get; private set; }

    private readonly List<ResumeSectionType> _sectionOrder =
    [
        ResumeSectionType.Skills,
        ResumeSectionType.ProfessionalExperience,
        ResumeSectionType.Education,
        ResumeSectionType.Certifications,
        ResumeSectionType.Projects
    ];
    public IReadOnlyList<ResumeSectionType> SectionOrder
        => _sectionOrder.AsReadOnly();

    public ResumeAppearance(int titleFontSize, int sectionHeaderFontSize, int mainBodyFontSize, string fontFamily, string fontColor, AlignmentType topHeaderAlignment, bool hideCertificationIssuer, bool hideSkills, bool useSkillCategories)
    {
        TitleFontSize = titleFontSize;
        SectionHeaderFontSize = sectionHeaderFontSize;
        MainBodyFontSize = mainBodyFontSize;
        FontFamily = fontFamily;
        FontColor = fontColor;
        TopHeaderAlignment = topHeaderAlignment;
        HideCertificationIssuer = hideCertificationIssuer;
        HideSkills = hideSkills;
        UseSkillCategories = useSkillCategories;
    }

    public static ResumeAppearance CreateDefault(bool showMainSummary)
    {
        var appearance = new ResumeAppearance(18, 14, 10, "Carlito, sans-serif", "#1a2e5b", AlignmentType.Center, false, false, false)
        {
            ShowMainSummary = showMainSummary
        };


        return appearance;
    }

    public void Update(int titleFontSize, int sectionHeaderFontSize, int mainBodyFontSize, string fontFamily, string fontColor, AlignmentType topHeaderAlignment, bool hideCertificationIssuer, bool showMainSummary, IEnumerable<ResumeSectionType> sectionOrder, bool hideSkills, bool useSkillCategories)
    {
        UpdateSectionOrder(sectionOrder);

        TitleFontSize = titleFontSize;
        SectionHeaderFontSize = sectionHeaderFontSize;
        MainBodyFontSize = mainBodyFontSize;
        FontFamily = fontFamily;
        FontColor = fontColor;
        TopHeaderAlignment = topHeaderAlignment;
        HideCertificationIssuer = hideCertificationIssuer;
        ShowMainSummary = showMainSummary;
        HideSkills = hideSkills;
        UseSkillCategories = useSkillCategories;
        
        MarkUpdated();
    }

    private void UpdateSectionOrder(IEnumerable<ResumeSectionType> sectionOrder)
    {
        var sections = sectionOrder.ToList();
        var supportedSections = Enum.GetValues<ResumeSectionType>();

        if (sections.Count != supportedSections.Length || !supportedSections.All(sections.Contains))
        {
            throw new ArgumentException("Section order must contain every supported section exactly once.", nameof(sectionOrder));
        }

        _sectionOrder.Clear();
        _sectionOrder.AddRange(sections);
    }
}
