import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";
import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useFormContext } from "react-hook-form";

type FontSizeField =
  | "appearance.titleFontSize"
  | "appearance.sectionHeaderFontSize"
  | "appearance.mainBodyFontSize";

type FontSizeDropdownProps = {
  label: string;
  field: FontSizeField;
  sizes: number[];
  fallbackSize: number;
};

const FontSizeDropdown = ({ field, sizes }: FontSizeDropdownProps) => {
  const { setValue } = useFormContext<UpdateResumeRequest>();

  return (
    <DropdownActions
      actions={sizes.map((size) => ({
        label: `${size}pt`,
        onClick: () =>
          setValue(field, size, {
            shouldDirty: true,
          }),
      }))}
    />
  );
};

export default FontSizeDropdown;
