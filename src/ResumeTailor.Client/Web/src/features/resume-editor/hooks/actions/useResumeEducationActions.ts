import { useFieldArray, useFormContext } from "react-hook-form";
import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

export const useResumeEducationActions = () => {
  const { control, getValues } = useFormContext<UpdateResumeRequest>();

  const { append, remove, update } = useFieldArray({
    control,
    name: "education",
    keyName: "fieldId",
  });

  const getEducationIndex = (libraryEducationId: number) => {
    return getValues("education").findIndex(
      (education) => education.libraryEducationId === libraryEducationId,
    );
  };

  const addEducation = (libraryEducationId: number) => {
    const education = getValues("education");

    if (getEducationIndex(libraryEducationId) !== -1) {
      return;
    }

    const sortOrder =
      Math.max(0, ...education.map((item) => item.sortOrder)) + 1;

    append({
      id: null,
      libraryEducationId,
      sortOrder,
    });
  };

  const removeEducation = (libraryEducationId: number) => {
    const index = getEducationIndex(libraryEducationId);

    if (index === -1) return;

    remove(index);
  };

  const replaceEducation = (
    currentLibraryEducationId: number,
    newLibraryEducationId: number,
  ) => {
    const index = getEducationIndex(currentLibraryEducationId);

    if (index === -1) return;

    if (getEducationIndex(newLibraryEducationId) !== -1) {
      return;
    }

    const current = getValues("education")[index];

    update(index, {
      ...current,
      libraryEducationId: newLibraryEducationId,
    });
  };

  return {
    addEducation,
    removeEducation,
    replaceEducation,
  };
};
