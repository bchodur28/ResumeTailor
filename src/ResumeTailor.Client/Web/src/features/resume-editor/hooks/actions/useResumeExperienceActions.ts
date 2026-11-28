import { useFieldArray, useFormContext } from "react-hook-form";
import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

export const useResumeExperienceActions = () => {
  const { control, getValues } = useFormContext<UpdateResumeRequest>();

  const { append, remove } = useFieldArray({
    control,
    name: "experiences",
    keyName: "fieldId",
  });

  const getExperienceIndex = (libraryExperienceId: number) => {
    return getValues("experiences").findIndex(
      (experience) => experience.libraryExperienceId === libraryExperienceId,
    );
  };

  const addExperience = (
    libraryExperienceId: number,
    librarySummaryId: number | null = null,
  ) => {
    const experiences = getValues("experiences");

    if (getExperienceIndex(libraryExperienceId) !== -1) {
      return;
    }

    const sortOrder =
      Math.max(0, ...experiences.map((item) => item.sortOrder)) + 1;

    append({
      id: null,
      libraryExperienceId,
      librarySummaryId,
      sortOrder,
      bullets: [],
    });
  };

  const removeExperience = (libraryExperienceId: number) => {
    const index = getExperienceIndex(libraryExperienceId);

    if (index === -1) return;

    remove(index);
  };

  return {
    addExperience,
    removeExperience,
  };
};
