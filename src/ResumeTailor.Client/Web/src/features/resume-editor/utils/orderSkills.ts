import type { SkillResponse } from "../../../api/contracts/accounts/SkillResponse";
import type { ResolvedExperience } from "../../../models/Experience/ResolvedExperience";

export const orderSkills = (
  skills: SkillResponse[],
  experiences: ResolvedExperience[],
): SkillResponse[] => {
  const orderedSkills: SkillResponse[] = [];
  const usedSkillIds = new Set<number>();

  const addSkillsFromText = (text: string) => {
    const normalizedText = text.toLowerCase();

    for (const skill of skills) {
      if (usedSkillIds.has(skill.id)) continue;

      if (normalizedText.includes(skill.value.toLowerCase())) {
        orderedSkills.push(skill);
        usedSkillIds.add(skill.id);
      }
    }
  };

  const selectedExperiences = experiences
    .filter((exp) => exp.useInResume)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const employment = selectedExperiences.filter(
    (exp) => exp.type === "employment",
  );

  const projects = selectedExperiences.filter(
    (exp) => exp.type === "personalProject",
  );

  for (const company of employment) {
    const bullets = company.bullets
      .filter((bullet) => bullet.useInResume)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    for (const bullet of bullets) {
      addSkillsFromText(bullet.value);
    }
  }

  for (const project of projects) {
    const bullets = project.bullets
      .filter((bullet) => bullet.useInResume)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const summary = project.summaries.find((s) => s.useInResume);

    for (const bullet of bullets) {
      addSkillsFromText(bullet.value);
    }

    addSkillsFromText(project.title ?? "");
    addSkillsFromText(summary?.value ?? "");
    addSkillsFromText(project.techStack ?? "");
  }

  // Append skills that weren't found in the resume content
  for (const skill of skills) {
    if (!usedSkillIds.has(skill.id)) {
      orderedSkills.push(skill);
    }
  }

  return orderedSkills;
};
