import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";

import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

export const useAvailableEducation = () => {
  const { educationMapping } = useResumeEditorData();
  const { control } = useFormContext<UpdateResumeRequest>();

  const education = useWatch({
    control,
    name: "education",
  });

  const selectedIds = new Set(
    (education ?? []).map((item) => item.libraryEducationId),
  );

  const availableItems = [...educationMapping.values()].filter(
    (item) => !selectedIds.has(item.libraryEducationId),
  );

  const availableEducation = availableItems.filter(
    (item) => item.type === "degree",
  );

  const availableCertifications = availableItems.filter(
    (item) => item.type === "certification",
  );

  return {
    availableEducation,
    availableCertifications,
    hasAvailableEducation: availableEducation.length > 0,
    hasAvailableCertifications: availableCertifications.length > 0,
  };
};
