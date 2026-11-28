import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

export const useAvailableProjects = () => {
  const { experienceMapping } = useResumeEditorData();

  const { control } = useFormContext<UpdateResumeRequest>();

  const experiences = useWatch({
    control,
    name: "experiences",
  });

  const selectedIds = new Set(
    (experiences ?? []).map((experience) => experience.libraryExperienceId),
  );

  return [...experienceMapping.values()].filter(
    (experience) =>
      experience.type === "personalProject" &&
      !selectedIds.has(experience.libraryExperienceId),
  );
};
