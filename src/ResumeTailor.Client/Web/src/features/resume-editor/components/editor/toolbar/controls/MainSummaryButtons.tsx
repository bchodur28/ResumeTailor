import Button from "@/components/ui/buttons/Button";
import { useResumeSummaryActions } from "@/features/resume-editor/hooks/actions/useResumeSummaryActions";
import { useResumeSummary } from "@/features/resume-editor/hooks/selectors/useResumeSummary";

const MainSummaryButtons = () => {
  const { setShowMainSummary, addMainSummary } = useResumeSummaryActions();

  const { hasResumeSummary, hasLibrarySummary, showMainSummary } =
    useResumeSummary();

  if (hasResumeSummary && showMainSummary) return null;

  if (hasResumeSummary) {
    return (
      <Button
        styleType="filter"
        label="Show Summary"
        onClick={setShowMainSummary}
      />
    );
  }

  if (hasLibrarySummary) {
    return (
      <Button styleType="filter" label="Add Summary" onClick={addMainSummary} />
    );
  }

  return null;
};

export default MainSummaryButtons;
