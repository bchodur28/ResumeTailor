import { useAvailableEducation } from "@/features/resume-editor/hooks/selectors/useResumeEducation";
import {
  Book,
  Folder2Open,
  ListCheck,
  PatchCheck,
  TextParagraph,
} from "react-bootstrap-icons";
import AddCertificationDropdown from "./controls/AddCertificationDropdown";
import AddEducationDropdown from "./controls/AddEducationDropdown";
import Toolbar from "@/components/ui/toolbar/Toolbar";
import { useResumeSummaryActions } from "@/features/resume-editor/hooks/actions/useResumeSummaryActions";
import { useResumeSummary } from "@/features/resume-editor/hooks/selectors/useResumeSummary";
import { useFormContext, useWatch } from "react-hook-form";
import FontSizeDropdown from "./controls/FontSizeDropdown";
import FontFamilyDropdown from "./controls/FontFamilyDropdown";
import AccentColorDropdown from "./controls/AccentColorDropdown";
import SectionOrderingDropdown from "./controls/SectionOrderDropdown";
import { useAvailableExperiences } from "@/features/resume-editor/hooks/selectors/useResumeExperiences";
import AddProjectDropdown from "./controls/AddProjectDropdown";
import { useResumeSkills } from "@/features/resume-editor/hooks/selectors/useResumeSkills";
import { useResumeSkillsActions } from "@/features/resume-editor/hooks/actions/useResumeSkillsActions";

const ResumeEditorToolbar = () => {
  const { hasAvailableEducation, hasAvailableCertifications } =
    useAvailableEducation();

  const { setShowMainSummary, addMainSummary } = useResumeSummaryActions();
  const { hasResumeSummary, hasLibrarySummary, showMainSummary } =
    useResumeSummary();

  const { hasAvailableProjectExperiences } = useAvailableExperiences();

  const { showSkillsSection } = useResumeSkillsActions();
  const { hasSkills, hideSkills } = useResumeSkills();

  const { control } = useFormContext();

  const titleFontSize = useWatch({
    control,
    name: "appearance.titleFontSize",
  });

  const sectionHeaderFontSize = useWatch({
    control,
    name: "appearance.sectionHeaderFontSize",
  });

  const mainBodyFontSize = useWatch({
    control,
    name: "appearance.mainBodyFontSize",
  });

  const fontFamily = useWatch({ control, name: "appearance.fontFamily" });

  return (
    <div className="flex justify-center-safe gap-4 w-full">
      <Toolbar
        actions={[
          ...(hasAvailableEducation
            ? [
                {
                  actionId: "add-education",
                  label: "Add Education",
                  iconComponent: Book,
                  children: <AddEducationDropdown />,
                },
              ]
            : []),
          ...(hasAvailableCertifications
            ? [
                {
                  actionId: "add-certification",
                  label: "Add Certification",
                  iconComponent: PatchCheck,
                  children: <AddCertificationDropdown />,
                },
              ]
            : []),
          ...(hasAvailableProjectExperiences
            ? [
                {
                  actionId: "add-project",
                  label: "Add Project",
                  iconComponent: Folder2Open,
                  children: <AddProjectDropdown />,
                },
              ]
            : []),
          ...(!showMainSummary && (hasResumeSummary || hasLibrarySummary)
            ? [
                {
                  actionId: "summary-controls",
                  label: hasResumeSummary ? "Show Summary" : "Add Summary",
                  iconComponent: TextParagraph,
                  onClick: () => {
                    if (hasResumeSummary) {
                      setShowMainSummary();
                    } else if (hasLibrarySummary) {
                      addMainSummary();
                    }
                  },
                },
              ]
            : []),
          ...(hasSkills && hideSkills
            ? [
                {
                  actionId: "show-skills",
                  label: "Show Skills",
                  iconComponent: ListCheck,
                  onClick: showSkillsSection,
                },
              ]
            : []),
          {
            actionId: "title-font-size",
            label: `Title (${titleFontSize ?? 16}pt)`,
            children: (
              <FontSizeDropdown
                label="Title"
                field="appearance.titleFontSize"
                sizes={[16, 17, 18, 19, 20]}
                fallbackSize={16}
              />
            ),
          },
          {
            actionId: "section-header-font-size",
            label: `Sections (${sectionHeaderFontSize ?? 14}pt)`,
            children: (
              <FontSizeDropdown
                label="Sections"
                field="appearance.sectionHeaderFontSize"
                sizes={[14, 15, 16]}
                fallbackSize={14}
              />
            ),
          },
          {
            actionId: "main-body-font-size",
            label: `Main (${mainBodyFontSize ?? 10}pt)`,
            children: (
              <FontSizeDropdown
                label="Main"
                field="appearance.mainBodyFontSize"
                sizes={[10, 11, 12]}
                fallbackSize={10}
              />
            ),
          },
          {
            actionId: "font-family",
            label: `Font (${fontFamily ?? "Default"})`,
            children: <FontFamilyDropdown />,
          },
          {
            actionId: "accent-color",
            label: "Accent Color",
            children: <AccentColorDropdown />,
          },
          {
            actionId: "section-order",
            label: "Section Order",
            children: <SectionOrderingDropdown />,
          },
        ]}
      />
    </div>
  );
};

export default ResumeEditorToolbar;
