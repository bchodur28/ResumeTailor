import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

type LabelProps = ComponentPropsWithoutRef<"label"> & {
  required?: boolean;
};

const Label = ({
  children,
  required = false,
  className,
  ...props
}: LabelProps) => {
  return (
    <label
      className={twMerge(
        "text-sm md:text-base font-medium text-slate-700",
        className,
      )}
      {...props}
    >
      {children}
      {required && <span className="text-red-500"> *</span>}
    </label>
  );
};

export default Label;
