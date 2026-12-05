import Button from "../../../components/ui/buttons/Button";
import ButtonContainer from "../../../components/ui/buttons/ButtonContainer";
import DropdownButton from "../../../components/ui/buttons/DropdownButton";
import { Files, Grid3x3Gap, Info, List, Table } from "react-bootstrap-icons";
import type { ResumeSummaryQuery } from "../../../api/contracts/resumes/ResumeSummaryQuery";
import type { Dispatch, SetStateAction } from "react";
import DropdownActions from "../../../components/ui/dropdowns/DropdownActions";
import ResumeFilterControl from "./ResumeFilterControl";
import ResumeSortControl from "./ResumeSortControl";

export type TrackingQuery = Omit<ResumeSummaryQuery, "accountId">;

type TrackingToolBarProps = {
  query: TrackingQuery;
  setQuery: Dispatch<SetStateAction<TrackingQuery>>;
  totalPages: number;
  totalCount: number;
  totalUnfilteredCount: number;
  useTable: boolean;
  setUseTable: Dispatch<SetStateAction<boolean>>;
  interestedCount: number;
  rejectedCount: number;
  appliedCount: number;
  interviewingCount: number;
  offerReceivedCount: number;
  offerAcceptedCount: number;
};

const createStatItem = (label: string, count: number) => (
  <li className="flex gap-2 items-center">
    <p className="text-gray-700">{label}</p>
    <p>{count}</p>
  </li>
);

const TrackingToolBar = ({
  query,
  setQuery,
  totalPages,
  totalCount,
  totalUnfilteredCount,
  useTable,
  setUseTable,
  interestedCount,
  rejectedCount,
  appliedCount,
  interviewingCount,
  offerReceivedCount,
  offerAcceptedCount,
}: TrackingToolBarProps) => {
  const onPageChange = (page: number) => {
    setQuery((prev) => ({
      ...prev,
      page,
    }));
  };

  const onItemsPerPageChange = (pageSize: number) => {
    setQuery((prev) => ({
      ...prev,
      pageSize,
      page: 1,
    }));
  };

  return (
    <ButtonContainer hasStyle={true} align="space-between" isRelative={true}>
      <ResumeFilterControl query={query} setQuery={setQuery} />
      <ResumeSortControl query={query} setQuery={setQuery} />
      {totalPages > 1 && (
        <DropdownButton
          label={`${query.page}/${totalPages}`}
          iconComponent={Files}
          hideLabel={false}
          styleType="filter"
          hideIconOnMobile
        >
          <DropdownActions
            actions={Array.from({ length: totalPages }, (_, index) => ({
              label: `${index + 1}`,
              onClick: () => onPageChange(index + 1),
            }))}
          />
        </DropdownButton>
      )}
      <DropdownButton
        label={`${totalCount < query.pageSize ? "Count: " + totalCount : "Page: " + query.page}`}
        styleType="filter"
        iconComponent={List}
        hideIconOnMobile
      >
        <DropdownActions
          actions={([12, 24, 48, "All"] as const).map((count) => ({
            label: `${count}`,
            onClick: () =>
              onItemsPerPageChange(
                count === "All" ? (totalUnfilteredCount ?? 48) : count,
              ),
          }))}
        />
      </DropdownButton>
      <div className="hidden min-[640px]:block">
        <Button
          label={useTable ? "Switch to Grid" : "Switch to Table"}
          iconComponent={useTable ? Grid3x3Gap : Table}
          styleType="filter"
          labelSlideOut
          hideIconOnMobile
          onClick={() => {
            setQuery((prevQuery) => ({
              ...prevQuery,
              page: 1,
              pageSize: totalUnfilteredCount ?? 48,
            }));
            setUseTable(!useTable);
          }}
        />
      </div>

      <DropdownButton
        label="Stats (Per Page)"
        iconComponent={Info}
        styleType="filter"
        labelSlideOut
        hideIconOnMobile
      >
        <ul className="flex flex-col justify-end gap-2 p-2 text-sm">
          {createStatItem("Total Resumes:", totalUnfilteredCount)}
          {createStatItem("Interested:", interestedCount)}
          {createStatItem("Applied:", appliedCount)}
          {createStatItem("Interviewing:", interviewingCount)}
          {createStatItem("Rejected:", rejectedCount)}
          {createStatItem("Offered:", offerReceivedCount)}
          {createStatItem("Accepted:", offerAcceptedCount)}
        </ul>
      </DropdownButton>
    </ButtonContainer>
  );
};

export default TrackingToolBar;
