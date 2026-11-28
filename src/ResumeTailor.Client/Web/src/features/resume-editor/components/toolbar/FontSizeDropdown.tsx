import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";
import DropdownButton from "../../../../components/ui/buttons/DropdownButton";
import DropdownActions from "../../../../components/ui/dropdowns/DropdownActions";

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

const FontSizeDropdown = ({
  label,
  field,
  sizes,
  fallbackSize,
}: FontSizeDropdownProps) => {
  const { control, setValue } = useFormContext<UpdateResumeRequest>();

  const fontSize = useWatch({
    control,
    name: field,
  });

  return (
    <DropdownButton
      label={`${label} (${fontSize ?? fallbackSize}pt)`}
      styleType="filter"
    >
      <DropdownActions
        actions={sizes.map((size) => ({
          label: `${size}pt`,
          onClick: () =>
            setValue(field, size, {
              shouldDirty: true,
            }),
        }))}
      />
    </DropdownButton>
  );
};

export default FontSizeDropdown;
