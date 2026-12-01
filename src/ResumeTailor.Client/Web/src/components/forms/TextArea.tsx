import type { UseFormRegisterReturn } from "react-hook-form";
import Label from "../ui/typography/Label";

type TextAreaProps = {
  id: string;
  label: string;
  registration?: UseFormRegisterReturn;
  error?: string;
  placeholder?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  rows?: number;
  borderColorClass?: string;
  optionalText?: string;
};

const TextArea = ({
  id,
  label,
  registration,
  error,
  placeholder,
  onFocus,
  onBlur,
  rows,
  borderColorClass,
  optionalText,
}: TextAreaProps) => {
  return (
    <div className="flex flex-col flex-1">
      <div className={`flex ${error ? "justify-between" : "justify-start"}`}>
        <Label htmlFor={id}>
          {label}
          {optionalText && (
            <span className="ml-1 text-gray-500 text-sm font-regular">{`(${optionalText})`}</span>
          )}
        </Label>
        {error && <span className="text-red-500">{error}</span>}
      </div>
      <textarea
        className={`border p-2 rounded ${borderColorClass ?? "border-gray-300"} bg-gray-50 text-sm font-medium sm:text-base sm:font-normal`}
        placeholder={placeholder}
        id={id}
        {...registration}
        onFocus={() => {
          onFocus?.();
        }}
        onBlur={(e) => {
          registration?.onBlur?.(e);
          onBlur?.();
        }}
        rows={rows ?? 4}
      />
    </div>
  );
};

export default TextArea;
