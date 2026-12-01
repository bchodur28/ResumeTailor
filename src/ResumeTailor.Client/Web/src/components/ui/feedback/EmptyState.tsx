import type { PropsWithChildren } from "react";
import Heading from "../typography/Heading";
import Text from "../typography/Text";

type EmptyStateProps = PropsWithChildren<{
  main: string;
  secondary?: string;
}>;

const EmptyState = ({ main, secondary, children }: EmptyStateProps) => (
  <div className="flex justify-center">
    <section className="flex flex-col items-center empty-state w-lg box-shadow p-4 rounded-2xl bg-white color-border">
      <Heading variant="card">{main}</Heading>
      {secondary && <Text>{secondary}</Text>}
      {children && <div className="mt-4">{children}</div>}
    </section>
  </div>
);

export default EmptyState;
