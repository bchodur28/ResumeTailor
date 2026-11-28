import type { CSSProperties } from "react";
import type { ResolvedResume } from "../../../models/resumes/ResolvedResume";

export const getResumeStyles = (
  appearance: ResolvedResume["appearance"],
): CSSProperties => {
  const headerAlignment = {
    left: "flex-start",
    center: "center",
    right: "flex-end",
  }[appearance.topHeaderAlignment];

  return {
    "--resume-title-font-size": `${appearance.titleFontSize}pt`,
    "--resume-section-font-size": `${appearance.sectionHeaderFontSize}pt`,
    "--resume-main-font-size": `${appearance.mainBodyFontSize}pt`,
    "--resume-font-family": appearance.fontFamily,
    "--resume-primary-color": appearance.fontColor,
    "--resume-top-header-alignment": headerAlignment,
  } as CSSProperties;
};
