import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";
import { RESUME_FONTS } from "@/features/resume-editor/constants/resumeFonts";
import { useFormContext } from "react-hook-form";

const FontFamilyDropdown = () => {
  const { setValue } = useFormContext<UpdateResumeRequest>();

  return (
    <FontFamilyDropdownActions
      actions={RESUME_FONTS.map((font) => ({
        label: font.name,
        fontFamily: font.name,
        onClick: () =>
          setValue("appearance.fontFamily", font.name, { shouldDirty: true }),
      }))}
    />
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
