import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

export const useResumeAppearance = () => {
  const { control } = useFormContext<UpdateResumeRequest>();

  return useWatch({
    control,
    name: "appearance",
  });
};
