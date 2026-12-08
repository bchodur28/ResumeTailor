import type { GenerationEligibilityReason } from "@/models/resumes/GenerationEligibilityReason";
import type { GenerationRecommendation } from "@/models/resumes/GenerationRecommendation";

type GenerationMessage = {
  message: string;
  action?: {
    label: string;
    to: string;
  };
};

export const generationEligibilityMessages: Record<
  GenerationEligibilityReason,
  GenerationMessage
> = {
  insufficientCredits: {
    message: "You need at least one available credit to generate a resume.",
  },

  noExperiences: {
    message:
      "Add at least one experience to your library before generating a resume.",
    action: {
      label: "Add Experience",
      to: "/app/library/experience",
    },
  },

  insufficientBullets: {
    message:
      "Add at least two accomplishment bullets to your library before generating a resume.",
    action: {
      label: "Add Bullets",
      to: "/app/library/experience",
    },
  },
};

export const generationRecommendationMessages: Record<
  GenerationRecommendation,
  GenerationMessage
> = {
  addMoreBulletsPerExperience: {
    message:
      "Adding multiple bullets to each experience gives AI more options to select and prioritize accomplishments relevant to the job description.",
    action: {
      label: "Add More Bullets",
      to: "/app/library/experience",
    },
  },
};
