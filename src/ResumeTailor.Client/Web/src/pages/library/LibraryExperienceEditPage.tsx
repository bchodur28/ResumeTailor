import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { useQueryClient } from "@tanstack/react-query";

import { useLibraryExperience } from "../../hooks/useLibraryExperience";
import { useDateFormat } from "../../hooks/useDateFormat";
import { updateLibraryExperience } from "../../api/experienceApi";

import type { LibraryExperienceRequest } from "../../api/contracts/library/LibraryExperienceRequest";
import type { LibraryExperienceResponse } from "../../api/contracts/library/LibraryExperienceResponse";
import type { LibraryBulletResponse } from "../../api/contracts/library/LibraryBulletResponse";
import type { LibraryBulletRequest } from "../../api/contracts/library/LibraryBulletRequest";
import type { LibrarySummaryResponse } from "../../api/contracts/library/LibrarySummaryResponse";
import type { LibrarySummaryRequest } from "../../api/contracts/library/LibrarySummaryRequest";

import Message from "../../components/ui/feedback/Message";
import LibraryExperienceEditor from "../../features/library/components/LibraryExperienceEditor";
import Heading from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";

const mapBulletResponseToRequest = (
  experienceId: number,
  bullet: LibraryBulletResponse,
): LibraryBulletRequest => {
  return {
    id: bullet.id,
    experienceId: experienceId,
    value: bullet.value,
    isDeleting: bullet.isDeleted,
  };
};

const mapSummaryResponseToRequest = (
  experienceId: number,
  summary: LibrarySummaryResponse,
): LibrarySummaryRequest => {
  return {
    id: summary.id,
    experienceId: experienceId,
    value: summary.value,
    isPrimary: summary.isPrimary,
    isDeleting: summary.isDeleted,
  };
};

const mapExperienceResponseToRequest = (
  experience: LibraryExperienceResponse,
): LibraryExperienceRequest => {
  return {
    type: experience.type,
    title: experience.title,
    organization: experience.organization ?? null,
    location: experience.location ?? null,
    started: experience.started,
    ended: experience.ended ?? null,
    link: experience.link ?? null,
    techStack: experience.techStack ?? null,
    letAiChooseBullets: experience.letAiChooseBullets ?? true,
    maxBulletsToChoose: experience.maxBulletsToChoose,
    letAiChooseSummary: experience.letAiChooseSummary ?? true,
    summaries: experience.summaries.map((summary) =>
      mapSummaryResponseToRequest(experience.id, summary),
    ),
    bullets: experience.bullets.map((bullet) =>
      mapBulletResponseToRequest(experience.id, bullet),
    ),
  };
};

const LibraryExperienceEditPage = () => {
  const { experienceId } = useParams();
  const id = Number(experienceId);

  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();
  const { formatDate } = useDateFormat();

  const {
    data: experience,
    isLoading,
    error,
    refetch,
  } = useLibraryExperience(id);

  const initialValues = useMemo(
    () => (experience ? mapExperienceResponseToRequest(experience) : undefined),
    [experience],
  );

  const handleSave = async (
    request: LibraryExperienceRequest,
  ): Promise<LibraryExperienceRequest> => {
    const token = await getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });

    await updateLibraryExperience(id, request, token);

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["library-experiences-list-items"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["generation-eligibility"],
      }),
    ]);

    const result = await refetch();

    if (result.error || !result.data) {
      throw new Error("Unable to retrieve saved experience.");
    }

    return mapExperienceResponseToRequest(result.data);
  };

  return (
    <div className="flex flex-col gap-4 items-center w-xl max-[640px]:w-full">
      <Heading variant="page">Edit Experience Library</Heading>

      <Text variant="description">
        Edit your experience details below. Add multiple bullets and summaries
        to accurately describe your experience. AI will use this information to
        generate your resume per posting description. You control how many
        bullets are included in resumes.
      </Text>

      {isLoading && <p>Loading...</p>}

      {error && <Message type="error" message={error.message} />}

      {initialValues && (
        <LibraryExperienceEditor
          key={id}
          experienceId={id}
          initialValues={initialValues}
          onSave={handleSave}
          formatDate={formatDate}
        />
      )}
    </div>
  );
};

export default LibraryExperienceEditPage;
