import styles from "../../../../components/resume/Resume.module.css";
import { useResolvedResume } from "../../hooks/selectors/useResolvedResume";
import { getResumeStyles } from "../../utils/getResumeStyles";
import ResumeHeader from "./ResumeHeader";
import ResumeSummarySection from "./ResumeSummarySection";
import ResumeSkillsSection from "./ResumeSkillsSection";
import ResumeExperienceSection from "./ResumeExperienceSection";
import ResumeEducationSection from "./ResumeEducationSection";
import ResumeCertificationSection from "./ResumeCertificationSection";
import ResumeProjectSection from "./ResumeProjectSection";

const Resume = () => {
  const resume = useResolvedResume();

  if (!resume) {
    return null;
  }

  const hideCertificationIssuer = resume.appearance.hideCertificationIssuer;

  return (
    <>
      <div className={styles.resume} style={getResumeStyles(resume.appearance)}>
        <ResumeHeader header={resume} />
        <ResumeSummarySection summary={resume.summary} />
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
