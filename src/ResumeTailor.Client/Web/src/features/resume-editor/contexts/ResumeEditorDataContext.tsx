import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useResumeDetails } from "../../../hooks/useResumeDetails";
import { useLibraryEducation } from "../../../hooks/useLibraryEducation";
import { useLibraryExperiences } from "../../../hooks/useLibraryExperiences";

import type { ResumeResponse } from "../../../api/contracts/resumes/ResumeResponse";

import { resolveEducation } from "../resolvers/resolveEducation";
import { resolveExperiences } from "../resolvers/resolveExperience";

const EMPTY_EDUCATION: NonNullable<
  ReturnType<typeof useLibraryEducation>["data"]
> = [];

const EMPTY_EXPERIENCES: NonNullable<
  ReturnType<typeof useLibraryExperiences>["data"]
> = [];

const useResumeEditorDataValue = (resumeId: number) => {
  const { data: resumeDetails, isLoading, error } = useResumeDetails(resumeId);

  const { data: availableEducation = EMPTY_EDUCATION } = useLibraryEducation();

  const { data: availableLibraryExperiences = EMPTY_EXPERIENCES } =
    useLibraryExperiences();

  const [savedResume, setSavedResume] = useState<ResumeResponse | null>(null);

  const baseResume = savedResume ?? resumeDetails?.resume;

  const educationMapping = useMemo(
    () => resolveEducation(availableEducation),
    [availableEducation],
  );

  const experienceMapping = useMemo(
    () =>
      resolveExperiences(availableLibraryExperiences, baseResume?.experiences),
    [availableLibraryExperiences, baseResume?.experiences],
  );

  return useMemo(
    () => ({
      resumeId,
      resumeDetails,
      baseResume,
      setSavedResume,
      availableEducation,
      availableLibraryExperiences,
      educationMapping,
      experienceMapping,
      isLoading,
      error,
    }),
    [
      resumeId,
      resumeDetails,
      baseResume,
      availableEducation,
      availableLibraryExperiences,
      educationMapping,
      experienceMapping,
      isLoading,
      error,
    ],
  );
};

type ResumeEditorDataContextValue = ReturnType<typeof useResumeEditorDataValue>;

const ResumeEditorDataContext =
  createContext<ResumeEditorDataContextValue | null>(null);

type ResumeEditorDataProviderProps = {
  resumeId: number;
  children: ReactNode;
};

export const ResumeEditorDataProvider = ({
  resumeId,
  children,
}: ResumeEditorDataProviderProps) => {
  const value = useResumeEditorDataValue(resumeId);

  return (
    <ResumeEditorDataContext.Provider value={value}>
      {children}
    </ResumeEditorDataContext.Provider>
  );
};

export const useResumeEditorData = () => {
  const context = useContext(ResumeEditorDataContext);

  if (!context) {
    throw new Error(
      "useResumeEditorData must be used within ResumeEditorDataProvider",
    );
  }

  return context;
};
