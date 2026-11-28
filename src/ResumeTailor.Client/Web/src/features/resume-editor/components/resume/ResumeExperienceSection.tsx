import type { ResolvedExperience } from "../../../../models/Experience/ResolvedExperience";

import Section from "../../../../components/resume/Section";
import ResumeExperienceItem from "./ResumeExperienceItem";

type ResumeExperienceSectionProps = {
  experiences: ResolvedExperience[];
};

const ResumeExperienceSection = ({
  experiences,
}: ResumeExperienceSectionProps) => {
  const selectedExperiences = experiences
    .filter(
      (experience) =>
        experience.useInResume && experience.type === "employment",
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <Section title="PROFESSIONAL EXPERIENCE" topPtSpacing={8}>
      {selectedExperiences.map((experience, index) => (
        <ResumeExperienceItem
          key={experience.libraryExperienceId}
          experience={experience}
          index={index}
        />
      ))}
    </Section>
  );
};

export default ResumeExperienceSection;
