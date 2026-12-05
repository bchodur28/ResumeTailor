import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";

import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

export const useAvailableExperiences = () => {
  const { experienceMapping } = useResumeEditorData();
  const { control } = useFormContext<UpdateResumeRequest>();

  const experiences = useWatch({
    control,
    name: "experiences",
  });

  const selectedIds = new Set(
    (experiences ?? []).map((item) => item.libraryExperienceId),
  );

  const availableItems = [...experienceMapping.values()].filter(
    (item) => !selectedIds.has(item.libraryExperienceId),
  );

  const availableEmploymentExperiences = availableItems.filter(
    (item) =>
      item.type === "employment" ||
      item.type === "contract" ||
      item.type === "freelance",
  );

  const availableProjectExperiences = availableItems.filter(
    (item) =>
      item.type === "personalProject" ||
      item.type === "openSourceProject" ||
      item.type === "academicProject",
  );

  return {
    availableEmploymentExperiences,
    availableProjectExperiences,
    hasAvailableEmploymentExperiences:
      availableEmploymentExperiences.length > 0,
    hasAvailableProjectExperiences: availableProjectExperiences.length > 0,
  };
};
