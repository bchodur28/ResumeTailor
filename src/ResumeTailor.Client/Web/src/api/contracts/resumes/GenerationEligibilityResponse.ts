import type { GenerationEligibilityReason } from "@/models/resumes/GenerationEligibilityReason";
import type { GenerationRecommendation } from "@/models/resumes/GenerationRecommendation";

export type GenerationEligibilityResponse = {
  canGenerate: boolean;
  reasons: GenerationEligibilityReason[];
  recommendations: GenerationRecommendation[];
};
