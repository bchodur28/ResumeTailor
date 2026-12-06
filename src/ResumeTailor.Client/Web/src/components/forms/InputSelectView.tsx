import type { UseFormRegisterReturn } from "react-hook-form";
import type { Option } from "../../models/forms/Option";
import Input from "./Input";
import Select from "./Select";
import DetailItem from "../ui/DetailItem";

type InputSelectViewProps = {
  id: string;
  inputLabel: string;
  selectLabel: string;

  options: Option[];
  registration?: UseFormRegisterReturn;

  inputValue: string;
  selectValue?: Option;

  onSelectChange: (option: Option | undefined) => void;
  onInputBlur?: () => void;
  onSelectBlur?: () => void;

  isInput: boolean;
  type?: string;

  inputError?: string;
  selectError?: string;
  isValid?: boolean;

  inputPlaceholder?: string;
  selectPlaceholder?: string;
  selectOptionalText?: string;
};

const InputSelectView = ({
  id,
  inputLabel,
  selectLabel,
  options,
  registration,
  inputValue,
  selectValue,
  onSelectChange,
  onInputBlur,
  onSelectBlur,
  isInput,
  type = "text",
  inputError,
  selectError,
  isValid,
  inputPlaceholder,
  selectPlaceholder,
  selectOptionalText,
}: InputSelectViewProps) => {
  if (!isInput) {
    const valueToDisplay = [inputValue, selectValue?.label]
      .filter(Boolean)
      .join(" — ");

    return <DetailItem label={inputLabel} value={valueToDisplay} />;
  }

  return (
    <div className="flex gap-2">
      <div className="flex-1 min-w-0">
        <Input
          id={`${id}-input`}
          label={inputLabel}
          type={type}
          registration={registration}
          error={inputError}
          isValid={isValid}
          onBlur={onInputBlur}
          placeholder={inputPlaceholder}
        />
      </div>

      <div className="flex-1 min-w-0">
        <Select
          id={`${id}-select`}
          label={selectLabel}
          options={options}
          value={selectValue}
          onChange={onSelectChange}
          onBlur={onSelectBlur}
          error={selectError}
          placeholder={selectPlaceholder}
          optionalText={selectOptionalText}
        />
      </div>
    </div>
  );
};

export default InputSelectView;
