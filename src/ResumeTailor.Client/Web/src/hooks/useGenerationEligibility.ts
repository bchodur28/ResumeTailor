import { useAuth0 } from "@auth0/auth0-react";
import { useQuery } from "@tanstack/react-query";

import { getGenerationEligibility } from "@/api/resumeApi";

export const useGenerationEligibility = () => {
  const { getAccessTokenSilently, isAuthenticated, user } = useAuth0();

  return useQuery({
    queryKey: ["generation-eligibility", user?.sub],
    queryFn: async () => {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      return getGenerationEligibility(token);
    },
    enabled: isAuthenticated && !!user?.sub,
  });
};
