import type { ResumeResponse } from "../../../api/contracts/resumes/ResumeResponse";
import type { UpdateResumeRequest } from "../../../api/contracts/resumes/UpdateResumeRequest";

export const mapResumeToRequest = (
  resume: ResumeResponse,
): UpdateResumeRequest => ({
  name: resume.resumeName ?? "",
  summary: resume.resumeSummaryVersion?.trim() ?? null,

  education: resume.education.map((education, index) => ({
    id: education.id,
    libraryEducationId: education.libraryEducationId,
    sortOrder: index + 1,
  })),

  experiences: resume.experiences.map((experience, index) => ({
    id: experience.id,
    libraryExperienceId: experience.libraryExperienceId,
    librarySummaryId: experience.primarySummary?.librarySummaryId ?? null,
    sortOrder: index + 1,
    bullets: experience.bullets.map((bullet, index) => ({
      id: bullet.id,
      libraryBulletId: bullet.libraryBulletId,
      sortOrder: bullet.sortOrder ?? index + 1,
      useAiAlternative: bullet.useAiAlternative,
    })),
  })),

  appearance: resume.appearance,
});
