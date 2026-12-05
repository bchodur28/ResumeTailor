import Radio from "@/components/forms/Radio";
import DropdownButton from "@/components/ui/buttons/DropdownButton";
import {
  ResumeSummarySortBy,
  type ResumeSummarySortByValue,
} from "@/models/resumes/ResumeSummarySortBy";
import { SortUp } from "react-bootstrap-icons";
import type { TrackingQuery } from "./TrackingToolBar";

type ResumeSortControlProp = {
  query: TrackingQuery;
  setQuery: React.Dispatch<React.SetStateAction<TrackingQuery>>;
};

const ResumeSortControl = ({ query, setQuery }: ResumeSortControlProp) => {
  const getSortLabel = () => {
    switch (query.sortBy) {
      case ResumeSummarySortBy.AppliedDate:
        return `Sort: Applied On ${query.descending ? "(Newest)" : "(Oldest)"}`;
      case ResumeSummarySortBy.InterviewedDate:
        return `Sort: Interviewed On ${query.descending ? "Newest" : "Oldest"}`;
      default:
        return "Sort";
    }
  };

  const onSortChange = (
    sortBy: ResumeSummarySortByValue,
    descending: boolean,
  ) => {
    setQuery((prev) => ({
      ...prev,
      sortBy,
      descending,
      page: 1,
    }));
  };

  return (
    <DropdownButton
      label={getSortLabel()}
      iconComponent={SortUp}
      styleType="filter"
      hideIconOnMobile
    >
      <div className="p-4">
        <div className="flex gap-2 w-64 justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-md font-semibold text-gray-800">Sort By:</h2>
            <div className="flex flex-col gap-2 pl-4">
              <Radio
                id="applied-newest"
                label="Applied On (Newest)"
                name="sortOption"
                checked={
                  query.sortBy === ResumeSummarySortBy.AppliedDate &&
                  query.descending
                }
                onChange={() =>
                  onSortChange(ResumeSummarySortBy.AppliedDate, true)
                }
              />
              <Radio
                id="applied-oldest"
                label="Applied On (Oldest)"
                name="sortOption"
                checked={
                  query.sortBy === ResumeSummarySortBy.AppliedDate &&
                  !query.descending
                }
                onChange={() =>
                  onSortChange(ResumeSummarySortBy.AppliedDate, false)
                }
              />
              <Radio
                id="interviewed-newest"
                label="Interviewed On (Newest)"
                name="sortOption"
                checked={
                  query.sortBy === ResumeSummarySortBy.InterviewedDate &&
                  query.descending
                }
                onChange={() =>
                  onSortChange(ResumeSummarySortBy.InterviewedDate, true)
                }
              />
              <Radio
                id="interviewed-oldest"
                label="Interviewed On (Oldest)"
                name="sortOption"
                checked={
                  query.sortBy === ResumeSummarySortBy.InterviewedDate &&
                  !query.descending
                }
                onChange={() =>
                  onSortChange(ResumeSummarySortBy.InterviewedDate, false)
                }
              />
              <Radio
                id="status-order-rejected"
                label="Status (Rejected -> Accepted)"
                name="sortOption"
                checked={
                  query.sortBy === ResumeSummarySortBy.Status &&
                  !query.descending
                }
                onChange={() => onSortChange(ResumeSummarySortBy.Status, false)}
              />
              <Radio
                id="status-order-accepted"
                label="Status (Accepted -> Rejected)"
                name="sortOption"
                checked={
                  query.sortBy === ResumeSummarySortBy.Status &&
                  query.descending
                }
                onChange={() => onSortChange(ResumeSummarySortBy.Status, true)}
              />
              <Radio
                id="salary"
                label="Salary"
                name="sortOption"
                checked={query.sortBy === ResumeSummarySortBy.Salary}
                onChange={() => onSortChange(ResumeSummarySortBy.Salary, true)}
              />
            </div>
          </div>
        </div>
      </div>
    </DropdownButton>
  );
};

export default ResumeSortControl;
