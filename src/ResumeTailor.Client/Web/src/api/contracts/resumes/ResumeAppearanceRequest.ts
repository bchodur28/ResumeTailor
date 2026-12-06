import type { ResumeSectionTypeValue } from "@/models/common/ResumeSectionType";

export interface ResumeAppearanceRequest {
  id: number | null;
  titleFontSize: number;
  sectionHeaderFontSize: number;
  mainBodyFontSize: number;
  fontFamily: string;
  fontColor: string;
  topHeaderAlignment: string;
  hideCertificationIssuer: boolean;
  showMainSummary: boolean;
  sectionOrder: ResumeSectionTypeValue[];
  hideSkills: boolean;
  useSkillCategories: boolean;
}
