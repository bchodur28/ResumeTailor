import { useFormContext } from "react-hook-form";
import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

export const useResumeAppearanceActions = () => {
  const { setValue } = useFormContext<UpdateResumeRequest>();

  const changeTopHeaderAlignment = (alignment: "left" | "center" | "right") => {
    setValue("appearance.topHeaderAlignment", alignment, {
      shouldDirty: true,
    });
  };

  const changeHideCertificationIssuer = (hide: boolean) => {
    setValue("appearance.hideCertificationIssuer", hide, {
      shouldDirty: true,
    });
  };

  return {
    changeTopHeaderAlignment,
    changeHideCertificationIssuer,
  };
};
