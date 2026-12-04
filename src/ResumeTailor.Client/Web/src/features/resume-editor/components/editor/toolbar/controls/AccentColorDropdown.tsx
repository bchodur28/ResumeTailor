import { useFormContext } from "react-hook-form";
import DropdownButton from "../../../../../../components/ui/buttons/DropdownButton";
import type { UpdateResumeRequest } from "../../../../../../api/contracts/resumes/UpdateResumeRequest";

const colorMapping = [
  "#1a2e5b",
  "#1B72C4",
  "#10288C",
  "#562B82",
  "#40692C",
  "#59695C",
  "#A30008",
  "#D15700",
];

const AccentColorDropdown = () => {
  const { setValue } = useFormContext<UpdateResumeRequest>();

  return (
    <DropdownButton label="Accent Color" styleType="filter">
      <ColorDropdownActions
        actions={colorMapping.map((hex) => ({
          hex: hex,
          onClick: () =>
            setValue("appearance.fontColor", hex, { shouldDirty: true }),
        }))}
      />
    </DropdownButton>
  );
};

export type ColorDropdownProps = {
  actions: { hex: string; onClick: () => void }[];
};

const ColorDropdownActions = ({ actions }: ColorDropdownProps) => {
  return (
    <>
      <ul className="grid grid-cols-5 gap-2 p-2 ">
        {actions.map((action) => (
          <li key={action.hex}>
            <button
              className="w-full h-8 hover:shadow-sm hover:scale-105 transition-transform duration-200"
              style={{ backgroundColor: action.hex }}
              type="button"
              onClick={() => {
                action.onClick();
              }}
            ></button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default AccentColorDropdown;
