import { useAccount } from "@/contexts/AccountContext";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";
import { useWatch, useFormContext } from "react-hook-form";
import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";

export const useResumeSummary = () => {
  const { baseResume, librarySummary } = useResumeEditorData();
  const { control } = useFormContext<UpdateResumeRequest>();

  const summary = useWatch({ control, name: "summary" });
  const showMainSummary = useWatch({
    control,
    name: "appearance.showMainSummary",
  });

  const resumeVersion = summary?.trim();
  const libraryVersion = librarySummary?.trim();

  const hasAiSummary = !!baseResume?.aiSummaryVersion?.trim();
  const hasLibrarySummary = !!libraryVersion;
  const hasResumeSummary = !!resumeVersion || hasAiSummary;

  const resumeSummaryMatchesLibraryVerison =
    hasLibrarySummary && resumeVersion === libraryVersion;

  const isUsingAiSummary = hasAiSummary && !resumeVersion;

  const originalSummary = baseResume?.resumeSummaryVersion?.trim() || null;
  const currentSummary = summary?.trim() || null;

  const hasSummaryChanged = !!baseResume && currentSummary !== originalSummary;

  return {
    hasAiSummary,
    hasResumeSummary,
    hasLibrarySummary,
    showMainSummary,
    resumeSummaryMatchesLibraryVerison,
    isUsingAiSummary,
    hasSummaryChanged,
  };
};
