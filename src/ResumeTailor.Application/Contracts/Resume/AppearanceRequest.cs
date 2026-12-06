
using ResumeTailor.Domain.Resumes.ResumeAppearance;

namespace ResumeTailor.Application.Contracts.Resume;

public sealed record AppearanceRequest(
    int TitleFontSize,
    int SectionHeaderFontSize,
    int MainBodyFontSize,
    string FontFamily,
    string FontColor,
    AlignmentType TopHeaderAlignment,
    bool HideCertificationIssuer,
    bool ShowMainSummary,
    IReadOnlyList<ResumeSectionType> SectionOrder,
    bool HideSkills,
    bool UseSkillCategories);
