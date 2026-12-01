import { type ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

type TextVariant =
  | "body"
  | "description"
  | "caption"
  | "emphasis"
  | "label"
  | "eyebrow"
  | "lead";

type TextProps = ComponentPropsWithoutRef<"p"> & {
  variant?: TextVariant;
};

const variants: Record<TextVariant, string> = {
  body: "text-sm md:text-base text-slate-800",
  description: "text-base md:text-lg text-slate-500 leading-relaxed",
  caption: "text-xs md:text-sm text-slate-500",
  emphasis: "text-sm md:text-base font-medium text-slate-800",
  label: "text-sm font-medium text-slate-600",
  eyebrow:
    "text-sm md:text-lg font-semibold uppercase tracking-widest primary-color-300",
  lead: "text-lg md:text-xl text-slate-700",
};

const Text = ({
  variant = "body",
  className,
  children,
  ...props
}: TextProps) => {
  return (
    <p className={twMerge(variants[variant], className)} {...props}>
      {children}
    </p>
  );
};

export default Text;
