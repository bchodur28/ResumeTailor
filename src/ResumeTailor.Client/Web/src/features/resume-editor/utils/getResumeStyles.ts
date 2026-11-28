import type { CSSProperties } from "react";
import type { ResolvedResume } from "../../../models/resumes/ResolvedResume";
import { RESUME_FONTS } from "../constants/resumeFonts";

export const getResumeStyles = (
  appearance: ResolvedResume["appearance"],
): CSSProperties => {
  const headerAlignment = {
    left: "flex-start",
    center: "center",
    right: "flex-end",
  }[appearance.topHeaderAlignment];

  const font = RESUME_FONTS.find((font) => font.name === appearance.fontFamily);

  const fontFamily = font
    ? `"${font.name}", ${font.fallback}`
    : '"Carlito", sans-serif';

  return {
    "--resume-title-font-size": `${appearance.titleFontSize}pt`,
    "--resume-section-font-size": `${appearance.sectionHeaderFontSize}pt`,
    "--resume-main-font-size": `${appearance.mainBodyFontSize}pt`,
    "--resume-font-family": fontFamily,
    "--resume-primary-color": appearance.fontColor,
    "--resume-top-header-alignment": headerAlignment,
  } as CSSProperties;
};
