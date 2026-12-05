import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import type { TrackingQuery } from "./TrackingToolBar";

type ResumePagePanelProps = {
  totalPages: number;
  setQuery: React.Dispatch<React.SetStateAction<TrackingQuery>>;
};

const ResumePagePanel = ({ totalPages, setQuery }: ResumePagePanelProps) => {
  const onPageChange = (page: number) => {
    setQuery((prev) => ({
      ...prev,
      page,
    }));
  };
  return (
    <DropdownActions
      actions={Array.from({ length: totalPages }, (_, index) => ({
        label: `${index + 1}`,
        onClick: () => onPageChange(index + 1),
      }))}
    />
  );
};

export default ResumePagePanel;
