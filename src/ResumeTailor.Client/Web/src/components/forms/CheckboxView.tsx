import type { UseFormRegisterReturn } from "react-hook-form";
import Checkbox from "./Checkbox";
import Text from "../ui/typography/Text";
import DetailItem from "../ui/DetailItem";

type CheckboxViewProps = {
  id: string;
  label: string;
  isInput: boolean;
  valueToDisplay?: string | null;
  registration?: UseFormRegisterReturn;
  error?: string;
};

const CheckboxView = ({
  id,
  label,
  isInput,
  valueToDisplay,
  registration,
}: CheckboxViewProps) => {
  return (
    <>
      {isInput && (
        <Checkbox
          id={id}
          label={label}
          registration={registration}
          labelOnLeft={true}
        />
      )}
      {!isInput && <DetailItem label={label} value={valueToDisplay} />}
    </>
  );
};

export default CheckboxView;
