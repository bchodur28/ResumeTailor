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

  const hideCertificationIssuer = resume.appearance.hideCertificationIssuer;

  return (
    <>
      <div className={styles.resume} style={getResumeStyles(resume.appearance)}>
        <ResumeHeaderSection header={resume} />
        <ResumeSummarySection
          summary={resume.summary}
          showSummary={resume.appearance.showMainSummary}
        />
        <ResumeSkillsSection skills={resume.skills} />
        <ResumeExperienceSection experiences={resume.experiences} />
        <ResumeEducationSection education={resume.education} />
        <ResumeCertificationSection
          education={resume.education}
          hideCertificationIssuer={hideCertificationIssuer}
        />
        <ResumeProjectSection experiences={resume.experiences} />
      </div>
    </>
  );
};

export default Resume;
