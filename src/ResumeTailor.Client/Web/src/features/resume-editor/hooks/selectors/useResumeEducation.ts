import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

const useAvailableEducationByType = (type: "degree" | "certification") => {
  const { educationMapping } = useResumeEditorData();

  const { control } = useFormContext<UpdateResumeRequest>();

  const education = useWatch({
    control,
    name: "education",
  });

  const selectedIds = new Set(
    (education ?? []).map((item) => item.libraryEducationId),
  );

  return [...educationMapping.values()].filter(
    (item) => item.type === type && !selectedIds.has(item.libraryEducationId),
  );
};

export const useAvailableEducation = () => {
  return useAvailableEducationByType("degree");
};

export const useAvailableCertifications = () => {
  return useAvailableEducationByType("certification");
};
