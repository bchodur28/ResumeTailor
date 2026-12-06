import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";
import { useFormContext } from "react-hook-form";

export const useResumeSkillsActions = () => {
  const { setValue, getValues } = useFormContext<UpdateResumeRequest>();

  const hideSkillsSection = () => {
    setValue("appearance.hideSkills", true, {
      shouldDirty: true,
    });
  };

  const showSkillsSection = () => {
    setValue("appearance.hideSkills", false, {
      shouldDirty: true,
    });
  };

  const toggleSkillCategories = () => {
    const current = getValues("appearance.useSkillCategories");

    setValue("appearance.useSkillCategories", !current, {
      shouldDirty: true,
    });
  };

  return {
    hideSkillsSection,
    showSkillsSection,
    toggleSkillCategories,
  };
};
