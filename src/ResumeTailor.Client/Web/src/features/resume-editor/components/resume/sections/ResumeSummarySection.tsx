import type { ResolvedResume } from "../../../../../models/resumes/ResolvedResume";
import InnerSection from "../parts/InnerSection";
import Section from "../parts/Section";

type ResumeSummarySectionProps = {
  summary: ResolvedResume["summary"];
};

const ResumeSummarySection = ({ summary }: ResumeSummarySectionProps) => {
  if (!summary) return null;

  return (
    <Section title="SUMMARY" topPtSpacing={8}>
      <InnerSection topPtSpacing={4} additionalClassName="flex gap-2">
        <p>{summary}</p>
      </InnerSection>
    </Section>
  );
};

export default ResumeSummarySection;
