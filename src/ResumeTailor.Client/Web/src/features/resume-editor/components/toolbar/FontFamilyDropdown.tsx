import { useFormContext, useWatch } from "react-hook-form";
import DropdownButton from "../../../../components/ui/buttons/DropdownButton";
import DropdownActions from "../../../../components/ui/dropdowns/DropdownActions";
import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";
import { RESUME_FONTS } from "../../constants/resumeFonts";

const FontFamilyDropdown = () => {
  const { control, setValue } = useFormContext<UpdateResumeRequest>();

  const fontFamily = useWatch({ control, name: "appearance.fontFamily" });
  return (
    <DropdownButton label={fontFamily} styleType="filter">
      <DropdownActions
        actions={RESUME_FONTS.map((font) => ({
          label: font.name,
          onClick: () =>
            setValue("appearance.fontFamily", font.name, { shouldDirty: true }),
        }))}
      />
    </DropdownButton>
  );
};

export default FontFamilyDropdown;
