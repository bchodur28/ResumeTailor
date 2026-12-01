import Text from "./typography/Text";

type DetailItemProps = {
  label: string;
  value: React.ReactNode;
};

const DetailItem = ({ label, value }: DetailItemProps) => (
  <div className="flex items-baseline gap-2">
    <Text variant="label">{label}:</Text>
    <Text variant="emphasis">{value}</Text>
  </div>
);

export default DetailItem;
