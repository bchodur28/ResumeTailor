import { Fragment, type ReactNode } from "react";
import {
  ResumeSectionType,
  type ResumeSectionTypeValue,
} from "@/models/common/ResumeSectionType";
import { useResolvedResume } from "../../hooks/selectors/useResolvedResume";
import { getResumeStyles } from "../../utils/getResumeStyles";
import styles from "./Resume.module.css";
import ResumeCertificationSection from "./sections/ResumeCertificationSection";
import ResumeEducationSection from "./sections/ResumeEducationSection";
import ResumeExperienceSection from "./sections/ResumeExperienceSection";
import ResumeHeaderSection from "./sections/ResumeHeaderSection";
import ResumeProjectSection from "./sections/ResumeProjectSection";
import ResumeSkillsSection from "./sections/ResumeSkillsSection";
import ResumeSummarySection from "./sections/ResumeSummarySection";

const Resume = () => {
  const resume = useResolvedResume();

  if (!resume) {
    return null;
  }

  const { appearance } = resume;

  const sectionComponents: Record<ResumeSectionTypeValue, ReactNode> = {
    [ResumeSectionType.Skills]: (
      <ResumeSkillsSection
        skills={resume.skills}
        skillCategories={resume.skillCategories}
        hideSkills={appearance.hideSkills}
        useSkillCategories={appearance.useSkillCategories}
      />
    ),
    [ResumeSectionType.ProfessionalExperience]: (
      <ResumeExperienceSection experiences={resume.experiences} />
    ),
    [ResumeSectionType.Education]: (
      <ResumeEducationSection education={resume.education} />
    ),
    [ResumeSectionType.Certifications]: (
      <ResumeCertificationSection
        education={resume.education}
        hideCertificationIssuer={appearance.hideCertificationIssuer}
      />
    ),
    [ResumeSectionType.Projects]: (
      <ResumeProjectSection experiences={resume.experiences} />
    ),
  };

  return (
    <div className={styles.resume} style={getResumeStyles(appearance)}>
      <ResumeHeaderSection header={resume} appearance={appearance} />

      <ResumeSummarySection
        summary={resume.summary}
        showSummary={appearance.showMainSummary}
      />

      {appearance.sectionOrder.map((section) => (
        <Fragment key={section}>{sectionComponents[section]}</Fragment>
      ))}
    </div>
  );
};

export default Resume;
