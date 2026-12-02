import { useAuth0 } from "@auth0/auth0-react";
import { useQuery } from "@tanstack/react-query";
import type { AiUsageRecord } from "../types/admin";
import { apiFetch } from "@/api/apiClient";

export const useAdminAiUsage = (from: string, to: string) => {
  const { getAccessTokenSilently } = useAuth0();

  return useQuery({
    queryKey: ["admin", "ai-usage", from, to],
    enabled: Boolean(from && to && from <= to),
    staleTime: 1000 * 60,

    queryFn: async ({ signal }): Promise<AiUsageRecord[]> => {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      const fromDate = new Date(`${from}T00:00:00Z`);
      const toDate = new Date(`${to}T00:00:00Z`);

      toDate.setUTCDate(toDate.getUTCDate() + 1);

      const params = new URLSearchParams({
        from: fromDate.toISOString(),
        to: toDate.toISOString(),
      });

      const response = await apiFetch(
        `/api/admin/analytics/ai-usage?${params}`,
        {
          signal,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.status === 403) {
        throw new Error("You do not have administrator access.");
      }

      if (!response.ok) {
        throw new Error("Failed to retrieve AI usage.");
      }

      return response.json();
    },
  });
};
