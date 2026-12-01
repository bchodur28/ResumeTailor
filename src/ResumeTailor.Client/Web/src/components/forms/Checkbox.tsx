import type { UseFormRegisterReturn } from "react-hook-form";
import Label from "../ui/typography/Label";

type InputProps = {
  id: string;
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  onClick?: (event: any) => void;
  registration?: UseFormRegisterReturn;
  labelOnLeft?: boolean;
};

const Checkbox = ({
  id,
  label,
  checked,
  registration,
  onChange,
  onClick,
  labelOnLeft = false,
}: InputProps) => {
  return (
    <div className="flex items-center gap-2">
      {labelOnLeft && (
        <Label htmlFor={id} className="mr-1">
          {label}
        </Label>
      )}
      <input
        className="h-4 w-4 cursor-pointer translate-y-0.5"
        type="checkbox"
        id={id}
        {...registration}
        checked={checked}
        onChange={(e) => {
          registration?.onChange?.(e);
          onChange?.(e.target.checked);
        }}
        onClick={onClick}
      />
      {labelOnLeft == false && (
        <Label htmlFor={id} className="mr-1">
          {label}
        </Label>
      )}
    </div>
  );
};

export default Checkbox;
