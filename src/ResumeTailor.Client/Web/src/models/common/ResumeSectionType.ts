export const ResumeSectionType = {
  ProfessionalExperience: "professionalExperience",
  Skills: "skills",
  Education: "education",
  Certifications: "certifications",
  Projects: "projects",
} as const;

export type ResumeSectionTypeValue =
  (typeof ResumeSectionType)[keyof typeof ResumeSectionType];

export const ResumeSectionTypeLabels: Record<ResumeSectionTypeValue, string> = {
  skills: "Skills",
  professionalExperience: "Professional Experience",
  education: "Education",
  certifications: "Certifications",
  projects: "Projects",
};

export const DEFAULT_SECTION_ORDER: ResumeSectionTypeValue[] = [
  ResumeSectionType.Skills,
  ResumeSectionType.ProfessionalExperience,
  ResumeSectionType.Education,
  ResumeSectionType.Certifications,
  ResumeSectionType.Projects,
];
