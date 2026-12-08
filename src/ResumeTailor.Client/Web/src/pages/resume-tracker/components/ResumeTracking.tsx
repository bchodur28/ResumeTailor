import { useState } from "react";
import type { ResumeSummaryQuery } from "../../../api/contracts/resumes/ResumeSummaryQuery";
import type { ToolbarAction } from "../../../components/ui/toolbar/Toolbar";
import { ResumeSummaryDateFilter } from "../../../models/resumes/ResumeSummaryDateFilter";
import { ResumeSummarySortBy } from "../../../models/resumes/ResumeSummarySortBy";
import { useResumeSummaries } from "../../../hooks/useResumeSummeries";
import ResumeGrid from "./ResumeGrid";
import ResumeCard from "./ResumeCard";
import EmptyState from "../../../components/ui/feedback/EmptyState";
import { useNavigate } from "react-router-dom";
import ResumeTable from "./ResumeTable";

import Loading from "../../../components/ui/feedback/Loading";
import ResumeFilterPanel from "./ResumeFilterPanel";
import ResumeSortPanel from "./ResumeSortPanel";
import ResumePagePanel from "./ResumePagePanel";
import ResumePageCountPanel from "./ResumePageCountPanel";
import ResumeStatisticsPanel from "./ResumeStatisticsPanel";
import { Filter, Grid3x3Gap, SortUp, Table } from "react-bootstrap-icons";
import Toolbar from "../../../components/ui/toolbar/Toolbar";
import Button from "@/components/ui/buttons/Button";

export type ResumeTrackingProps = {
  accountId: number;
};

const ResumeTracking = ({ accountId }: ResumeTrackingProps) => {
  const navigate = useNavigate();

  const [useTable, setUseTable] = useState(false);

  const [query, setQuery] = useState<Omit<ResumeSummaryQuery, "accountId">>({
    statuses: [],
    dateFilter: ResumeSummaryDateFilter.All,
    sortBy: ResumeSummarySortBy.AppliedDate,
    descending: true,
    page: 1,
    pageSize: 12,
  });

  const { data, isLoading, error } = useResumeSummaries({
    accountId: accountId,
    ...query,
  });

  const totalPages = data
    ? Math.ceil((data.totalCount ?? 0) / (query.pageSize ?? 12))
    : 0;

  const totalUnfilteredCount = data?.totalUnfilteredCount ?? 0;

  const hasResumes = totalUnfilteredCount > 0;
  const hasResults = (data?.items.length ?? 0) > 0;
  const hasMultipleResults = (data?.totalCount ?? 0) > 1;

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

  const toolbarActions: ToolbarAction[] = [
    ...(hasResumes
      ? [
          {
            actionId: "filter-controls",
            label: "Filter",
            iconComponent: Filter,
            children: <ResumeFilterPanel query={query} setQuery={setQuery} />,
          },
        ]
      : []),

    ...(hasMultipleResults
      ? [
          {
            actionId: "sort-controls",
            label: getSortLabel(),
            iconComponent: SortUp,
            keepLabelVisible: true,
            children: <ResumeSortPanel query={query} setQuery={setQuery} />,
          },
        ]
      : []),

    ...(totalPages > 1
      ? [
          {
            actionId: "page-control",
            label: `Page ${query.page} of ${totalPages}`,
            children: (
              <ResumePagePanel totalPages={totalPages} setQuery={setQuery} />
            ),
          },
        ]
      : []),

    ...(hasResults
      ? [
          {
            actionId: "page-count-controls",
            label: `${query.pageSize} per page`,
            children: (
              <ResumePageCountPanel
                totalUnfilteredCount={totalUnfilteredCount}
                setQuery={setQuery}
              />
            ),
          },
          {
            actionId: "table-card-control",
            label: useTable ? "Switch to Grid" : "Switch to Table",
            iconComponent: useTable ? Grid3x3Gap : Table,
            className: "hidden sm:flex",
            onClick: () => setUseTable((prev) => !prev),
          },
          {
            actionId: "resume-statistics-control",
            label: "Stats (Per Page)",
            children: (
              <ResumeStatisticsPanel
                totalUnfilteredCount={totalUnfilteredCount}
                resumeSummaryResponses={data?.items ?? []}
              />
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold self-center">Resumes</h1>

      {toolbarActions.length > 0 && (
        <div className="flex justify-center">
          <Toolbar actions={toolbarActions} />
        </div>
      )}

      {isLoading ? (
        <Loading />
      ) : error ? (
        <div>Error loading resume list items.</div>
      ) : totalUnfilteredCount === 0 ? (
        <EmptyState
          main="No resumes have been generated."
          secondary="Click below to generate a new resume."
        >
          <Button
            label="Generate resume"
            onClick={() => navigate("/app/generate")}
          />
        </EmptyState>
      ) : data?.items.length === 0 ? (
        <EmptyState
          main="No resumes were found."
          secondary="Try adjusting your filters."
        />
      ) : data ? (
        <>
          {/* Table: only visible at 640px+ when selected */}
          {useTable && (
            <div className="hidden min-[640px]:block">
              <ResumeTable resumeSummaries={data.items} />
            </div>
          )}

          {/* Cards: visible on mobile or when table isn't selected */}
          <ResumeGrid className={useTable ? "min-[640px]:hidden" : ""}>
            {data.items.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </ResumeGrid>
        </>
      ) : null}
    </div>
  );
};

export default ResumeTracking;
