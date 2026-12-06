import type { DeepPartialSkipArrayKey } from "react-hook-form";
import type { ResumeResponse } from "../../../api/contracts/resumes/ResumeResponse";
import type { ResolvedEducation } from "../../../models/education/ResolvedEducation";
import type { ResolvedExperience } from "../../../models/Experience/ResolvedExperience";
import type { ResolvedResume } from "../../../models/resumes/ResolvedResume";
import type { UpdateResumeRequest } from "../../../api/contracts/resumes/UpdateResumeRequest";
import { orderSkills } from "../utils/orderSkills";

type ResumeDraft = DeepPartialSkipArrayKey<UpdateResumeRequest>;

export const resolveResume = (
  baseResume: ResumeResponse,
  educationMapping: Map<number, ResolvedEducation>,
  experienceMapping: Map<number, ResolvedExperience>,
  formValues: ResumeDraft,
): ResolvedResume => {
  const selectedEducation = new Map(
    (formValues.education ?? [])
      .filter((education) => education.libraryEducationId != null)
      .map((education) => [education.libraryEducationId!, education]),
  );

  const selectedExperience = new Map(
    (formValues.experiences ?? [])
      .filter((experience) => experience.libraryExperienceId != null)
      .map((experience) => [experience.libraryExperienceId!, experience]),
  );

  const education = [...educationMapping.values()].map((education) => {
    const selected = selectedEducation.get(education.libraryEducationId);

    return {
      ...education,
      resumeEducationId: selected?.id ?? null,
      sortOrder: selected?.sortOrder ?? 0,
      useInResume: !!selected,
    };
  });

  const experiences = [...experienceMapping.values()].map((experience) => {
    const selected = selectedExperience.get(experience.libraryExperienceId);

    const selectedBullets = new Map(
      (selected?.bullets ?? [])
        .filter((bullet) => bullet.libraryBulletId != null)
        .map((bullet) => [bullet.libraryBulletId!, bullet]),
    );

    return {
      ...experience,
      resumeExperienceId: selected?.id ?? null,
      sortOrder: selected?.sortOrder ?? 0,
      useInResume: !!selected,

      summaries: experience.summaries.map((summary) => ({
        ...summary,
        useInResume:
          !!selected && selected.librarySummaryId === summary.librarySummaryId,
      })),

      bullets: experience.bullets.map((bullet) => {
        const selectedBullet = selectedBullets.get(bullet.libraryBulletId);

        const useAiAlternative = selectedBullet?.useAiAlternative ?? false;

        return {
          ...bullet,
          resumeBulletId: selectedBullet?.id ?? null,
          sortOrder: selectedBullet?.sortOrder ?? 0,
          useInResume: !!selectedBullet,
          useAiAlternative,
          value:
            useAiAlternative && bullet.aiAlternativeValue !== null
              ? bullet.aiAlternativeValue
              : bullet.value,
        };
      }),
    };
  });
  const summary =
    formValues.summary?.trim() || baseResume.aiSummaryVersion?.trim() || null;
  return {
    ...baseResume,
    summary: summary,
    education,
    experiences,

    appearance: {
      ...baseResume.appearance,
      ...formValues.appearance,
      id: baseResume.appearance.id,
    },

    skills: orderSkills(baseResume.skills ?? [], experiences),
    skillCategories: baseResume.skillCategories ?? [],
  };
};
