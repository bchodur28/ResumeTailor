import type { LibraryExperienceRequest } from "../../../api/contracts/library/LibraryExperienceRequest";
import { ExperienceType } from "../../../models/resumes/ExperienceType";

export const demoExperienceId = 1;

export const demoExperience: LibraryExperienceRequest = {
  type: ExperienceType.Employment,
  title: "Software Engineer",
  organization: "Acme Technologies",
  location: "San Francisco, CA",
  started: "2021-01-01",
  ended: "2023-11-01",
  link: null,
  techStack: null,
  letAiChooseBullets: true,
  maxBulletsToChoose: 5,
  letAiChooseSummary: true,
  summaries: [],
  bullets: [
    {
      id: 1,
      experienceId: demoExperienceId,
      value:
        "Developed and maintained scalable REST APIs using C# and ASP.NET Core.",
      isDeleting: false,
    },
    {
      id: 2,
      experienceId: demoExperienceId,
      value: "Built responsive web applications using React and TypeScript.",
      isDeleting: false,
    },
    {
      id: 3,
      experienceId: demoExperienceId,
      value:
        "Optimized database queries, reducing average response times by 35%.",
      isDeleting: false,
    },
    {
      id: 4,
      experienceId: demoExperienceId,
      value:
        "Collaborated with cross-functional teams to deliver new features in an Agile environment.",
      isDeleting: false,
    },
    {
      id: 5,
      experienceId: demoExperienceId,
      value:
        "Implemented automated unit and integration tests to improve application reliability.",
      isDeleting: false,
    },
  ],
};
