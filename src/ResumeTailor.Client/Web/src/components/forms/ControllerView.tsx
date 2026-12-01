import {
  Controller,
  useWatch,
  type Control,
  type FieldValues,
  type FieldPathByValue,
} from "react-hook-form";

import type { Option } from "../../models/forms/Option";
import Select from "./Select";
import DetailItem from "../ui/DetailItem";

type OptionId = Option["id"];

type ControllerViewProps<T extends FieldValues> = {
  label: string;
  name: FieldPathByValue<T, OptionId | undefined>;
  isInput: boolean;
  isRequired: boolean;
  options: Option[];
  control: Control<T>;
};

const ControllerView = <T extends FieldValues>({
  label,
  name,
  isInput,
  isRequired,
  options,
  control,
}: ControllerViewProps<T>) => {
  const selectedValue = useWatch({
    control,
    name,
  });

  const selectedOption = options.find((option) => option.id === selectedValue);

  return (
    <div>
      {isInput ? (
        <Controller
          name={name}
          control={control}
          rules={{
            required: isRequired ? "This field is required." : false,
          }}
          render={({ field, fieldState }) => (
            <Select
              id={field.name}
              label={label}
              options={options}
              value={options.find((option) => option.id === field.value)}
              onChange={(option) => {
                field.onChange(option?.id);
              }}
              onBlur={field.onBlur}
              isRequired={isRequired}
              error={fieldState.error?.message}
            />
          )}
        />
      ) : (
        <DetailItem label={label} value={selectedOption?.label ?? ""} />
      )}
    </div>
  );
};

export default ControllerView;
