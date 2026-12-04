import type { ResolvedResume } from "@/models/resumes/ResolvedResume";
import EditableInnerSection from "../parts/EditableInnerSection";
import Section from "../parts/Section";
import {
  Trash3,
  ArrowLeftRight,
  ArrowCounterclockwise,
  EyeSlash,
} from "react-bootstrap-icons";
import { useResumeSummaryActions } from "@/features/resume-editor/hooks/actions/useResumeSummaryActions";
import { useResumeSummary } from "@/features/resume-editor/hooks/selectors/useResumeSummary";

type ResumeSummarySectionProps = {
  summary: ResolvedResume["summary"];
  showSummary: ResolvedResume["appearance"]["showMainSummary"];
};

const ResumeSummarySection = ({
  summary,
  showSummary,
}: ResumeSummarySectionProps) => {
  if (!summary || !showSummary) return null;

  const {
    hideMainSummary,
    setToLibraryVersion,
    setToAiVersion,
    revertMainSummary,
  } = useResumeSummaryActions();

  const {
    hasAiSummary,
    hasLibrarySummary,
    resumeSummaryMatchesLibraryVerison,
    hasSummaryChanged,
    isUsingAiSummary,
  } = useResumeSummary();

  return (
    <Section title="SUMMARY" topPtSpacing={8}>
      <EditableInnerSection
        key="summary"
        editorId="summary"
        topPtSpacing={4}
        actions={[
          {
            label: "Hide Summary",
            icon: () => <EyeSlash size={20} />,
            onClick: hideMainSummary,
            releaseLockOnClick: true,
          },
          ...(hasSummaryChanged
            ? [
                {
                  label: "Revert to Original",
                  icon: () => <ArrowCounterclockwise size={20} />,
                  onClick: revertMainSummary,
                  releaseLockOnClick: true,
                },
              ]
            : []),
          ...(hasLibrarySummary && !resumeSummaryMatchesLibraryVerison
            ? [
                {
                  label: "Replace with Library Version",
                  icon: () => <ArrowLeftRight size={20} />,
                  onClick: setToLibraryVersion,
                  releaseLockOnClick: true,
                },
              ]
            : []),
          ...(hasAiSummary && !isUsingAiSummary
            ? [
                {
                  label: "Replace with AI Version",
                  icon: () => <ArrowLeftRight size={20} />,
                  onClick: setToAiVersion,
                  releaseLockOnClick: true,
                },
              ]
            : []),
        ]}
      >
        <p>{summary}</p>
      </EditableInnerSection>
    </Section>
  );
};

export default ResumeSummarySection;
