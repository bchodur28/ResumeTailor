import { Link } from "react-router-dom";
import Message from "@/components/ui/feedback/Message";

import {
  generationEligibilityMessages,
  generationRecommendationMessages,
} from "../generationEligibilityMessages";

import type { GenerationEligibilityReason } from "@/models/resumes/GenerationEligibilityReason";
import type { GenerationRecommendation } from "@/models/resumes/GenerationRecommendation";

type GenerationEligibilityMessagesProps = {
  reasons: GenerationEligibilityReason[];
  recommendations: GenerationRecommendation[];
};

const GenerationEligibilityMessages = ({
  reasons = [],
  recommendations = [],
}: GenerationEligibilityMessagesProps) => {
  const messages = [
    ...reasons.map((reason) => ({
      key: reason,
      ...generationEligibilityMessages[reason],
    })),
    ...recommendations.map((recommendation) => ({
      key: recommendation,
      ...generationRecommendationMessages[recommendation],
    })),
  ];

  if (messages.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {messages.map(({ key, message, action }) => (
        <div key={key} className="flex flex-col gap-2">
          <Message type="note" message={message} />

          {action && (
            <Link
              to={action.to}
              className="text-sm font-medium text-blue-600 hover:underline self-start"
            >
              {action.label} →
            </Link>
          )}
        </div>
      ))}
    </div>
  );
};

export default GenerationEligibilityMessages;
