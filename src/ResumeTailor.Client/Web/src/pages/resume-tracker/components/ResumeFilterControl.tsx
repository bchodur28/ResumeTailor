import Checkbox from "@/components/forms/Checkbox";
import Radio from "@/components/forms/Radio";
import DropdownButton from "@/components/ui/buttons/DropdownButton";
import type { ApplicationStatusValue } from "@/models/resumes/ApplicationStatus";
import type { TrackingQuery } from "./TrackingToolBar";
import {
  ResumeSummaryDateFilter,
  type ResumeSummaryDateFilterValue,
} from "@/models/resumes/ResumeSummaryDateFilter";

import { Filter } from "react-bootstrap-icons";

type ResumeFilterControlProps = {
  query: TrackingQuery;
  setQuery: React.Dispatch<React.SetStateAction<TrackingQuery>>;
};

const ResumeFilterControl = ({ setQuery, query }: ResumeFilterControlProps) => {
  const onStatusChange = (status: ApplicationStatusValue, checked: boolean) => {
    setQuery((prev) => ({
      ...prev,
      statuses: checked
        ? [...(prev.statuses ?? []), status]
        : (prev.statuses ?? []).filter((s) => s !== status),
      page: 1,
    }));
  };

  const onDateFilterChange = (value: ResumeSummaryDateFilterValue) => {
    setQuery((prev) => ({
      ...prev,
      dateFilter: value,
      page: 1,
    }));
  };
  return (
    <DropdownButton
      label="Filter"
      iconComponent={Filter}
      styleType="filter"
      hideIconOnMobile
      labelSlideOut
    >
      <div className="p-4 flex flex-col gap-4">
        <div className="flex gap-2 w-64 justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-md font-semibold text-gray-800">
              Filter by status
            </h2>
            <div className="flex flex-col gap-2 pl-4">
              <Checkbox
                id="interested"
                label="Interested"
                checked={query.statuses?.includes("interested") ?? false}
                onChange={(checked) => onStatusChange("interested", checked)}
              />
              <Checkbox
                id="applied"
                label="Applied"
                checked={query.statuses?.includes("applied") ?? false}
                onChange={(checked) => onStatusChange("applied", checked)}
              />
              <Checkbox
                id="rejected"
                label="Rejected"
                checked={query.statuses?.includes("rejected") ?? false}
                onChange={(checked) => onStatusChange("rejected", checked)}
              />
              <Checkbox
                id="offerReceived"
                label="Offered"
                checked={query.statuses?.includes("offerReceived") ?? false}
                onChange={(checked) => onStatusChange("offerReceived", checked)}
              />
              <Checkbox
                id="offerAccepted"
                label="Accepted"
                checked={query.statuses?.includes("offerAccepted") ?? false}
                onChange={(checked) => onStatusChange("offerAccepted", checked)}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-md font-semibold text-gray-800">
              Filter by date
            </h2>
            <div className="flex flex-col gap-2 pl-4">
              <Radio
                id="Today"
                label="Today"
                name="dateFilter"
                checked={query.dateFilter === "Today"}
                onChange={() => {
                  onDateFilterChange(ResumeSummaryDateFilter.Today);
                }}
              />
              <Radio
                id="ThisWeek"
                label="This Week"
                name="dateFilter"
                checked={query.dateFilter === "ThisWeek"}
                onChange={() => {
                  onDateFilterChange(ResumeSummaryDateFilter.ThisWeek);
                }}
              />
              <Radio
                id="ThisMonth"
                label="This Month"
                name="dateFilter"
                checked={query.dateFilter === "ThisMonth"}
                onChange={() => {
                  onDateFilterChange(ResumeSummaryDateFilter.ThisMonth);
                }}
              />
              <Radio
                id="all"
                label="All"
                name="dateFilter"
                checked={query.dateFilter === "All"}
                onChange={() => {
                  onDateFilterChange(ResumeSummaryDateFilter.All);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </DropdownButton>
  );
};

export default ResumeFilterControl;
