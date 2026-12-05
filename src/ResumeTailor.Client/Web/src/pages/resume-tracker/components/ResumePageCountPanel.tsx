import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import type { TrackingQuery } from "./TrackingToolBar";

type ResumePageCountPanelProps = {
  setQuery: React.Dispatch<React.SetStateAction<TrackingQuery>>;
  totalUnfilteredCount: number;
};

const ResumePageCountPanel = ({
  setQuery,
  totalUnfilteredCount,
}: ResumePageCountPanelProps) => {
  const onItemsPerPageChange = (pageSize: number) => {
    setQuery((prev) => ({
      ...prev,
      pageSize,
      page: 1,
    }));
  };
  return (
    <DropdownActions
      actions={([12, 24, 48, "All"] as const).map((count) => ({
        label: `${count}`,
        onClick: () =>
          onItemsPerPageChange(
            count === "All" ? (totalUnfilteredCount ?? 48) : count,
          ),
      }))}
    />
  );
};

export default ResumePageCountPanel;
