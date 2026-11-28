import { useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";
import { resolveResume } from "../../resolvers/resolveResume";

export const useResolvedResume = () => {
  const { baseResume, educationMapping, experienceMapping } =
    useResumeEditorData();

  const { control } = useFormContext<UpdateResumeRequest>();

  const formValues = useWatch({
    control,
  });

  return useMemo(() => {
    if (!baseResume) return null;

    return resolveResume(
      baseResume,
      educationMapping,
      experienceMapping,
      formValues,
    );
  }, [baseResume, educationMapping, experienceMapping, formValues]);
};
