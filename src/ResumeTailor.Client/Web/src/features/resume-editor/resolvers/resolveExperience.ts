import type { LibraryExperienceResponse } from "../../../api/contracts/library/LibraryExperienceResponse";
import type { ResumeResponse } from "../../../api/contracts/resumes/ResumeResponse";
import type { ResolvedExperience } from "../../../models/Experience/ResolvedExperience";

const resolveLibraryExperience = (
  experience: LibraryExperienceResponse,
): ResolvedExperience => {
  return {
    ...experience,
    resumeExperienceId: null,
    libraryExperienceId: experience.id,
    sortOrder: 0,
    useInResume: false,

    summaries: (experience.summaries ?? []).map((summary) => ({
      ...summary,
      resumeSummaryId: null,
      librarySummaryId: summary.id,
      wasManuallyChanged: false,
      aiReasoning: null,
      sortOrder: 0,
      useInResume: false,
    })),

    bullets: (experience.bullets ?? []).map((bullet) => ({
      ...bullet,
      resumeBulletId: null,
      libraryBulletId: bullet.id,
      aiAlternativeValue: null,
      aiReasoning: null,
      sortOrder: 0,
      isSourceDeleted: false,
      useInResume: false,
      useAiAlternative: false,
    })),
  };
};

export const resolveExperiences = (
  availableExperiences: LibraryExperienceResponse[],
  savedExperiences: ResumeResponse["experiences"] = [],
): Map<number, ResolvedExperience> => {
  const map = new Map<number, ResolvedExperience>();

  // Initialize all available library experiences.
  availableExperiences.forEach((experience) => {
    map.set(experience.id, resolveLibraryExperience(experience));
  });

  // Merge saved resume selections and AI metadata.
  savedExperiences.forEach((resumeExperience) => {
    const experience = map.get(resumeExperience.libraryExperienceId);

    if (!experience) return;

    experience.resumeExperienceId = resumeExperience.id;
    experience.sortOrder = resumeExperience.sortOrder;
    experience.useInResume = true;

    // Resolve selected summary.
    const primarySummary = resumeExperience.primarySummary;

    if (primarySummary) {
      experience.summaries = experience.summaries.map((summary) =>
        summary.librarySummaryId === primarySummary.librarySummaryId
          ? {
              ...summary,
              resumeSummaryId: primarySummary.id,
              wasManuallyChanged: primarySummary.wasManuallyChanged,
              aiReasoning: primarySummary.aiReasoning,
              sortOrder: primarySummary.sortOrder,
              value: primarySummary.value,
              useInResume: true,
            }
          : summary,
      );
    }

    // Resolve selected bullets.
    const resumeBullets = new Map(
      resumeExperience.bullets.map((bullet) => [
        bullet.libraryBulletId,
        bullet,
      ]),
    );

    experience.bullets = experience.bullets.map((bullet) => {
      const selected = resumeBullets.get(bullet.libraryBulletId);

      if (!selected) return bullet;

      return {
        ...bullet,
        resumeBulletId: selected.id,
        aiAlternativeValue: selected.aiAlternativeValue,
        aiReasoning: selected.aiReasoning,
        sortOrder: selected.sortOrder,
        isSourceDeleted: selected.isSourceDeleted,
        useInResume: true,
        useAiAlternative: selected.useAiAlternative,
      };
    });
  });

  return map;
};
