import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

import { getResumePdf } from "../../../api/resumeApi";
import { useResumeEditorData } from "../contexts/ResumeEditorDataContext";

export const useResumePdf = () => {
  const { getAccessTokenSilently } = useAuth0();

  const { resumeId, baseResume } = useResumeEditorData();

  const [isDownloading, setIsDownloading] = useState(false);

  const [downloadError, setDownloadError] = useState<string | null>(null);

  const downloadPdf = async () => {
    if (!baseResume || isDownloading) return;

    setIsDownloading(true);
    setDownloadError(null);

    try {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      const pdf = await getResumePdf(resumeId, token);

      const url = URL.createObjectURL(pdf);

      const link = document.createElement("a");

      link.href = url;
      link.download = `${baseResume.resumeName || "resume"}.pdf`;

      try {
        document.body.appendChild(link);
        link.click();
      } finally {
        link.remove();

        window.setTimeout(() => {
          URL.revokeObjectURL(url);
        }, 1000);
      }
    } catch {
      setDownloadError("Failed to download your resume.");
    } finally {
      setIsDownloading(false);
    }
  };

  const dismissDownloadError = () => {
    setDownloadError(null);
  };

  return {
    downloadPdf,
    isDownloading,
    downloadError,
    dismissDownloadError,
  };
};
