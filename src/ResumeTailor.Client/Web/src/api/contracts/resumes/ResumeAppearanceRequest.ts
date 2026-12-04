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
}
