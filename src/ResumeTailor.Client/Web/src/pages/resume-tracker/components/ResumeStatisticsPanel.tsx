import type { ResumeSummaryResponse } from "@/api/contracts/resumes/ResumeSummaryResponse";

const createStatItem = (label: string, count: number) => (
  <li className="flex gap-2 items-center">
    <p className="text-gray-700">{label}</p>
    <p>{count}</p>
  </li>
);

type ResumeStatisticsPanelProps = {
  totalUnfilteredCount: number;
  resumeSummaryResponses: ResumeSummaryResponse[];
};

const ResumeStatisticsPanel = ({
  totalUnfilteredCount,
  resumeSummaryResponses,
}: ResumeStatisticsPanelProps) => {
  const interestedCount =
    resumeSummaryResponses.filter(
      (resume) => resume.applicationTracking?.status === "interested",
    ).length ?? 0;

  const interviewingCount =
    resumeSummaryResponses.filter(
      (resume) => resume.applicationTracking?.status === "interviewing",
    ).length ?? 0;

  const offerReceivedCount =
    resumeSummaryResponses.filter(
      (resume) => resume.applicationTracking?.status === "offerReceived",
    ).length ?? 0;

  const offerAcceptedCount =
    resumeSummaryResponses.filter(
      (resume) => resume.applicationTracking?.status === "offerAccepted",
    ).length ?? 0;

  const appliedCount =
    resumeSummaryResponses.filter(
      (resume) => resume.applicationTracking?.status === "applied",
    ).length ?? 0;

  const rejectedCount =
    resumeSummaryResponses.filter(
      (resume) => resume.applicationTracking?.status === "rejected",
    ).length ?? 0;
  return (
    <ul className="flex flex-col justify-end gap-2 p-2 text-sm">
      {createStatItem("Total Resumes:", totalUnfilteredCount)}
      {createStatItem("Interested:", interestedCount)}
      {createStatItem("Applied:", appliedCount)}
      {createStatItem("Interviewing:", interviewingCount)}
      {createStatItem("Rejected:", rejectedCount)}
      {createStatItem("Offered:", offerReceivedCount)}
      {createStatItem("Accepted:", offerAcceptedCount)}
    </ul>
  );
};

export default ResumeStatisticsPanel;
