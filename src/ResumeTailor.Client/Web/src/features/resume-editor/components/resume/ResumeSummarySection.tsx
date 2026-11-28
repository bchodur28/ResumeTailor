import type { ResolvedResume } from "../../../../models/resumes/ResolvedResume";

import Section from "../../../../components/resume/Section";
import InnerSection from "../../../../components/resume/InnerSection";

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
