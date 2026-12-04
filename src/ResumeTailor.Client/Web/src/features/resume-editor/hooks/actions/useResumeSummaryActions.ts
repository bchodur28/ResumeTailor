import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";
import { useFormContext } from "react-hook-form";
import { useAccount } from "@/contexts/AccountContext";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

export const useResumeSummaryActions = () => {
  const { setValue } = useFormContext<UpdateResumeRequest>();
  const { baseResume, librarySummary } = useResumeEditorData();

  const setShowMainSummary = () => {
    setValue("appearance.showMainSummary", true, {
      shouldDirty: true,
    });
  };

  const hideMainSummary = () => {
    setValue("appearance.showMainSummary", false, {
      shouldDirty: true,
    });
  };

  const addMainSummary = () => {
    if (!librarySummary) return;

    setValue("summary", librarySummary, { shouldDirty: true });

    setValue("appearance.showMainSummary", true, {
      shouldDirty: true,
    });
  };

  const setToLibraryVersion = () => {
    if (!librarySummary) return;

    setValue("summary", librarySummary, { shouldDirty: true });
  };

  const setToAiVersion = () => {
    if (!baseResume?.aiSummaryVersion) return;

    setValue("summary", null, { shouldDirty: true });
  };

  const revertMainSummary = () => {
    if (!baseResume) return;

    setValue("summary", baseResume.resumeSummaryVersion?.trim() || null, {
      shouldDirty: true,
    });
  };

  return {
    setShowMainSummary,
    hideMainSummary,
    addMainSummary,
    setToLibraryVersion,
    setToAiVersion,
    revertMainSummary,
  };
};
