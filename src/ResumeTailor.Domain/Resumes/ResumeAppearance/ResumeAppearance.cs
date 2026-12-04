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
    public bool ShowMainSummary { get; private set; }

    public ResumeAppearance(int titleFontSize, int sectionHeaderFontSize, int mainBodyFontSize, string fontFamily, string fontColor, AlignmentType topHeaderAlignment, bool hideCertificationIssuer)
    {
        TitleFontSize = titleFontSize;
        SectionHeaderFontSize = sectionHeaderFontSize;
        MainBodyFontSize = mainBodyFontSize;
        FontFamily = fontFamily;
        FontColor = fontColor;
        TopHeaderAlignment = topHeaderAlignment;
        HideCertificationIssuer = hideCertificationIssuer;
    }

    public static ResumeAppearance CreateDefault(bool showMainSummary)
    {
        var appearance = new ResumeAppearance(18, 14, 10, "Carlito, sans-serif", "#1a2e5b", AlignmentType.Center, false)
        {
            ShowMainSummary = showMainSummary
        };


        return appearance;
    }

    public void Update(int titleFontSize, int sectionHeaderFontSize, int mainBodyFontSize, string fontFamily, string fontColor, AlignmentType topHeaderAlignment, bool hideCertificationIssuer, bool showMainSummary)
    {
        TitleFontSize = titleFontSize;
        SectionHeaderFontSize = sectionHeaderFontSize;
        MainBodyFontSize = mainBodyFontSize;
        FontFamily = fontFamily;
        FontColor = fontColor;
        TopHeaderAlignment = topHeaderAlignment;
        HideCertificationIssuer = hideCertificationIssuer;
        ShowMainSummary = showMainSummary;
        MarkUpdated();
    }
}
