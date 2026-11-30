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
      <FontFamilyDropdownActions
        actions={RESUME_FONTS.map((font) => ({
          label: font.name,
          fontFamily: font.name,
          onClick: () =>
            setValue("appearance.fontFamily", font.name, { shouldDirty: true }),
        }))}
      />
    </DropdownButton>
  );
};

export type FontFamilyDropdownProps = {
  actions: { label: string; fontFamily: string; onClick: () => void }[];
};

const FontFamilyDropdownActions = ({ actions }: FontFamilyDropdownProps) => {
  return (
    <>
      <ul className="dropdown-actions">
        {actions.map((action) => (
          <li key={action.label}>
            <button
              type="button"
              style={{ fontFamily: action.fontFamily }}
              onClick={() => {
                action.onClick();
              }}
            >
              {action.label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default FontFamilyDropdown;
