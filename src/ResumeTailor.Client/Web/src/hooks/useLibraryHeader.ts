import { useAuth0 } from "@auth0/auth0-react";
import { useQuery } from "@tanstack/react-query";
import { getLibraryHeaderAsync } from "@/api/headerApi";

export const useLibraryHeader = () => {
  const { getAccessTokenSilently } = useAuth0();

  return useQuery({
    queryKey: ["library-header"],
    queryFn: async () => {
      const token = await getAccessTokenSilently();
      return getLibraryHeaderAsync(token);
    },
  });
};
