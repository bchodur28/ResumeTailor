import type { LibraryExperienceResponse } from "@/api/contracts/library/LibraryExperienceResponse";
import type { LibraryBulletResponse } from "@/api/contracts/library/LibraryBulletResponse";
import type { LibraryEducationResponse } from "@/api/contracts/education/LibraryEducationResponse";
import type { LibrarySummaryResponse } from "@/api/contracts/library/LibrarySummaryResponse";

const bullet = (id: number, value: string): LibraryBulletResponse => ({
  id,
  value,
  aiRewrite: null,
  aiOpinion: null,
  aiScore: null,
  isDeleted: false,
});

const projectSummary: LibrarySummaryResponse = {
  id: 1,
  isPrimary: true,
  value:
    "A web application for organizing personal tasks and tracking progress.",
  aiRewrite: null,
  aiOpinion: null,
  aiScore: null,
  isDeleted: false,
};

export const DEMO_LIBRARY_EXPERIENCES: LibraryExperienceResponse[] = [
  {
    id: 1,
    type: "employment",
    title: "Software Engineer",
    organization: "Acme Technologies",
    location: "Minneapolis, MN",
    started: "2022-06-01",
    ended: null,
    link: null,
    techStack: null,
    primarySummary: null,
    summaries: [],
    letAiChooseSummary: false,
    letAiChooseBullets: true,
    maxBulletsToChoose: 5,
    resumeCount: 1,
    bullets: [
      bullet(
        1,
        "Designed and developed RESTful APIs using C# and .NET to streamline data exchange between internal applications and third-party platforms.",
      ),
      bullet(
        2,
        "Optimized SQL Server queries and database indexes, reducing average API response times by 30%.",
      ),
      bullet(
        3,
        "Developed reusable React and TypeScript components, improving UI consistency and reducing duplicate code across customer-facing applications.",
      ),
      bullet(
        4,
        "Implemented automated unit and integration tests for critical application workflows, increasing code coverage to 85%.",
      ),
      bullet(
        5,
        "Collaborated with product managers and UX designers to translate business requirements into scalable, user-focused application features.",
      ),
      bullet(
        6,
        "Configured Azure DevOps CI/CD pipelines to automate application builds, testing, and deployments, reducing manual release efforts.",
      ),
      bullet(
        7,
        "Refactored legacy application components to improve maintainability, reduce technical debt, and promote separation of concerns.",
      ),
      bullet(
        8,
        "Implemented centralized logging and application monitoring to identify production issues and improve troubleshooting efficiency.",
      ),
    ],
  },
  {
    id: 2,
    type: "employment",
    title: "Associate Software Engineer",
    organization: "Northstar Digital Solutions",
    location: "Saint Paul, MN",
    started: "2019-06-01",
    ended: "2022-05-31",
    link: null,
    techStack: null,
    primarySummary: null,
    summaries: [],
    letAiChooseSummary: false,
    letAiChooseBullets: true,
    maxBulletsToChoose: 4,
    resumeCount: 1,
    bullets: [
      bullet(
        9,
        "Developed and maintained internal business applications using ASP.NET MVC, C#, and Angular to support daily operations across multiple departments.",
      ),
      bullet(
        10,
        "Automated recurring data processing workflows, eliminating approximately 10 hours of manual work per week.",
      ),
      bullet(
        11,
        "Designed relational database schemas and SQL stored procedures to support reporting and business intelligence capabilities.",
      ),
      bullet(
        12,
        "Integrated third-party authentication services and implemented role-based access controls to secure sensitive application functionality.",
      ),
      bullet(
        13,
        "Investigated and resolved production defects using application logs, debugging tools, and root cause analysis to improve system reliability.",
      ),
      bullet(
        14,
        "Modernized legacy frontend functionality by migrating jQuery-based interfaces to reusable Angular components.",
      ),
      bullet(
        15,
        "Participated in peer code reviews and established shared coding practices to improve code quality and consistency across the development team.",
      ),
      bullet(
        16,
        "Containerized application dependencies using Docker, reducing local development environment setup time from several hours to under 30 minutes.",
      ),
    ],
  },
  {
    id: 3,
    type: "personalProject",
    title: "Task Tracker",
    organization: null,
    location: null,
    started: "2024-01-01",
    ended: "2024-05-01",
    link: null,
    techStack: "React, TypeScript, .NET",
    primarySummary: projectSummary,
    summaries: [projectSummary],
    letAiChooseSummary: true,
    letAiChooseBullets: true,
    maxBulletsToChoose: 3,
    resumeCount: 0,
    bullets: [
      bullet(
        6,
        "Built a responsive task management interface using React and TypeScript.",
      ),
      bullet(
        7,
        "Implemented REST endpoints for managing tasks and project milestones.",
      ),
    ],
  },
];

export const DEMO_LIBRARY_EDUCATION: LibraryEducationResponse[] = [
  {
    id: 1,
    type: "degree",
    institutionName: "Example State University",
    qualification: "Bachelor of Science",
    fieldOfStudy: "Computer Science",
    gpa: null,
    location: "Minneapolis, MN",
    started: "2018-08-01",
    ended: "2022-05-01",
    useForResume: true,
    resumeCount: 1,
  },
  {
    id: 2,
    type: "certification",
    institutionName: "Microsoft",
    qualification: "Microsoft Certified: Azure Fundamentals",
    fieldOfStudy: null,
    gpa: null,
    location: null,
    started: "2025-04-01",
    ended: "2025-04-01",
    useForResume: true,
    resumeCount: 0,
  },
  {
    id: 3,
    type: "certification",
    institutionName: "Amazon Web Services",
    qualification: "AWS Certified Cloud Practitioner",
    fieldOfStudy: null,
    gpa: null,
    location: null,
    started: "2025-06-01",
    ended: "2025-06-01",
    useForResume: true,
    resumeCount: 0,
  },
];
