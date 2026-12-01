import React, { type ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type HeadingVariant = "page" | "section" | "subsection" | "card";

type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  as?: HeadingTag;
  variant?: HeadingVariant;
};

const variants: Record<HeadingVariant, string> = {
  page: "text-2xl md:text-3xl font-semibold tracking-tight text-slate-800",
  section: "text-xl md:text-2xl font-semibold tracking-tight text-slate-800",
  subsection: "text-lg md:text-xl font-semibold text-slate-800",
  card: "text-base md:text-lg font-medium text-slate-800",
};

const Heading = ({
  as: Tag = "h2",
  variant = "section",
  className = "",
  children,
  ...props
}: HeadingProps) => {
  return (
    <Tag className={twMerge(variants[variant], className)} {...props}>
      {children}
    </Tag>
  );
};

export default Heading;
