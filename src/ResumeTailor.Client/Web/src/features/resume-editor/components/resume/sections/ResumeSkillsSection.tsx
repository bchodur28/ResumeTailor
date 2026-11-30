import type { ResolvedResume } from "../../../../../models/resumes/ResolvedResume";
import InnerSection from "../parts/InnerSection";
import Section from "../parts/Section";

type ResumeSkillsSectionProps = {
  skills: ResolvedResume["skills"];
};

const ResumeSkillsSection = ({ skills }: ResumeSkillsSectionProps) => {
  return (
    <Section title="SKILLS" topPtSpacing={8}>
      <InnerSection topPtSpacing={4} additionalClassName="flex gap-2">
        <p>{skills.map((skill) => skill.value).join(", ")}</p>
      </InnerSection>
    </Section>
  );
};

export default ResumeSkillsSection;
