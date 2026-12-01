import type { UseFormRegisterReturn } from "react-hook-form";
import Input from "./Input";
import Text from "../ui/typography/Text";
import DetailItem from "../ui/DetailItem";

type InputViewProps = {
  id: string;
  label: string;
  isInput: boolean;
  type?: string;
  valueToDisplay?: string | null;
  registration?: UseFormRegisterReturn;
  error?: string;
  isValid?: boolean;
  dateFormatterFn?: (date: string | null | undefined) => string;
};

const InputView = ({
  id,
  label,
  isInput,
  type,
  valueToDisplay,
  registration,
  error,
  isValid,
  dateFormatterFn,
}: InputViewProps) => {
  return (
    <>
      {isInput && (
        <Input
          id={id}
          label={label}
          type={type}
          registration={registration}
          error={error}
          isValid={isValid}
        />
      )}
      {!isInput && <DetailItem label={label} value={valueToDisplay} />}
    </>
  );
};

export default InputView;
