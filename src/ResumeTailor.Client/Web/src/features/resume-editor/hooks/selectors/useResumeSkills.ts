import { useWatch, useFormContext } from "react-hook-form";
import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

export const useResumeSkills = () => {
  const { baseResume } = useResumeEditorData();
  const { control } = useFormContext<UpdateResumeRequest>();

  const hideSkills = useWatch({
    control,
    name: "appearance.hideSkills",
  });

  const hasSkills = (baseResume?.skills?.length ?? 0) > 0;

  return {
    hideSkills,
    hasSkills,
  };
};
