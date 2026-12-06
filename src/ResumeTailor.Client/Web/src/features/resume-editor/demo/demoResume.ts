import type { ResumeDetailsResponse } from "@/api/contracts/resumes/ResumeDetailsResponse";
import type { ResumeExperienceResponse } from "@/api/contracts/resumes/ResumeExperienceResponse";
import type { ResumeEducationResponse } from "@/api/contracts/resumes/ResumeEducationResponse";
import type { ResumeEditorDemoData } from "../contexts/ResumeEditorDataContext";
import {
  DEMO_LIBRARY_EXPERIENCES,
  DEMO_LIBRARY_EDUCATION,
} from "./demoLibrary";
import type { LibraryExperienceResponse } from "@/api/contracts/library/LibraryExperienceResponse";
import { DEFAULT_SECTION_ORDER } from "@/models/common/ResumeSectionType";

const createSelectedExperience = (
  experience: LibraryExperienceResponse,
  sortOrder: number,
  selectedBulletIds: number[],
): ResumeExperienceResponse => ({
  id: experience.id,
  libraryExperienceId: experience.id,
  type: experience.type,
  title: experience.title,
  organization: experience.organization,
  location: experience.location,
  started: experience.started,
  ended: experience.ended,
  link: experience.link,
  techStack: experience.techStack,
  primarySummary: null,
  sortOrder,
  bullets: selectedBulletIds
    .map((id) => experience.bullets.find((bullet) => bullet.id === id))
    .filter((bullet) => bullet !== undefined)
    .map((bullet, index) => ({
      id: bullet.id,
      libraryBulletId: bullet.id,
      value: bullet.value,
      sortOrder: index + 1,
      isSourceDeleted: false,
      useAiAlternative: false,
      aiAlternativeValue:
        bullet.id === 2
          ? "Optimized SQL Server queries and indexes to achieve a 30% reduction in average API response times."
          : null,
      aiReasoning:
        bullet.id === 2
          ? "Uses terminology aligned with the job posting's emphasis on database optimization."
          : null,
    })),
});

const selectedExperiences: ResumeExperienceResponse[] = [
  createSelectedExperience(DEMO_LIBRARY_EXPERIENCES[0], 1, [1, 2, 3, 4, 7]),
  createSelectedExperience(DEMO_LIBRARY_EXPERIENCES[1], 2, [9, 11, 14]),
];

const degree = DEMO_LIBRARY_EDUCATION[0];

const selectedEducation: ResumeEducationResponse = {
  id: 1,
  libraryEducationId: degree.id,
  type: degree.type,
  institutionName: degree.institutionName,
  qualification: degree.qualification,
  fieldOfStudy: degree.fieldOfStudy,
  gpa: degree.gpa,
  location: degree.location,
  started: degree.started,
  ended: degree.ended,
  sortOrder: 1,
};

export const DEMO_RESUME_DETAILS: ResumeDetailsResponse = {
  resume: {
    id: 1,
    accountId: 1,
    resumeName: "Software Engineer Demo",
    aiScore: 85,
    aiScoreStaleness: "none",
    personName: "Alex Morgan",
    profession: "Software Engineer",
    email: "alex@example.com",
    phoneNumber: "612-555-0100",
    location: "Minneapolis, MN",
    resumeSummaryVersion:
      "Software engineer specializing in full-stack application development, API integration, and database performance.",
    aiSummaryVersion: null,
    personalLinks: [],
    skills: [
      // Languages & Frontend
      { id: 1, categoryId: 1, value: "C#" },
      { id: 2, categoryId: 1, value: "TypeScript" },
      { id: 3, categoryId: 1, value: "JavaScript" },
      { id: 4, categoryId: 1, value: "React" },
      { id: 5, categoryId: 1, value: "Angular" },
      { id: 6, categoryId: 1, value: "HTML" },
      { id: 7, categoryId: 1, value: "CSS" },

      // Backend & APIs
      { id: 8, categoryId: 2, value: ".NET" },
      { id: 9, categoryId: 2, value: "ASP.NET Core" },
      { id: 10, categoryId: 2, value: "Entity Framework Core" },
      { id: 11, categoryId: 2, value: "REST APIs" },
      { id: 12, categoryId: 2, value: "GraphQL" },

      // Databases
      { id: 13, categoryId: 3, value: "SQL Server" },
      { id: 14, categoryId: 3, value: "PostgreSQL" },
      { id: 15, categoryId: 3, value: "SQLite" },

      // Tools & Practices
      { id: 16, categoryId: 4, value: "Azure DevOps" },
      { id: 17, categoryId: 4, value: "Git" },
      { id: 18, categoryId: 4, value: "Docker" },
      { id: 19, categoryId: 4, value: "CI/CD" },
      { id: 20, categoryId: 4, value: "Unit Testing" },
      { id: 21, categoryId: 4, value: "Integration Testing" },

      // Uncategorized
      { id: 22, categoryId: null, value: "Agile Development" },
      { id: 23, categoryId: null, value: "Technical Documentation" },
    ],
    skillCategories: [
      { id: 1, value: "Languages & Frontend" },
      { id: 2, value: "Backend & APIs" },
      { id: 3, value: "Databases" },
      { id: 4, value: "Tools & Practices" },
    ],
    education: [selectedEducation],
    experiences: selectedExperiences,
    appearance: {
      id: 1,
      titleFontSize: 16,
      sectionHeaderFontSize: 14,
      mainBodyFontSize: 11,
      fontFamily: "Carlito",
      fontColor: "#1a2e5b",
      topHeaderAlignment: "left",
      hideCertificationIssuer: false,
      showMainSummary: true,
      sectionOrder: DEFAULT_SECTION_ORDER,
      hideSkills: false,
      useSkillCategories: false,
    },
  },
  aiAnalysis: {
    score: 85,
    summary:
      "The company develops enterprise software solutions that help businesses streamline operations and improve efficiency. This full-stack software engineering role focuses on building scalable applications, developing backend APIs, and delivering responsive user interfaces while collaborating with cross-functional teams.",
    strengths: [
      "Experience building REST APIs with C# and .NET.",
      "React and TypeScript frontend development.",
      "Measurable database performance improvements.",
    ],
    weaknesses: ["Limited evidence of cloud deployment experience."],
  },
  jobPosting: {
    id: "demo-job",
    companyName: "Example Technologies",
    jobTitle: "Full Stack Software Engineer",
    location: "Minneapolis, MN",
    workStyle: "hybrid",
    salaryMin: null,
    salaryMax: null,
    salary: null,
    salaryPeriod: null,
    salaryCurrency: null,
  },
  applicationTracking: {
    status: "interested",
    generated: "2026-11-01T00:00:00Z",
    applied: null,
    interviewed: null,
    offerReceived: null,
    offerAccepted: null,
    rejected: null,
  },
  aiMetaData: {
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    estimatedCost: 0,
  },
};

export const DEMO_LIBRARY_SUMMARY =
  "Full-stack software engineer experienced in developing scalable enterprise applications, integrating third-party systems, and building reliable backend services.";

export const DEMO_DATA: ResumeEditorDemoData = {
  resumeDetails: DEMO_RESUME_DETAILS,
  availableEducation: DEMO_LIBRARY_EDUCATION,
  availableLibraryExperiences: DEMO_LIBRARY_EXPERIENCES,
  librarySummary: DEMO_LIBRARY_SUMMARY,
};
