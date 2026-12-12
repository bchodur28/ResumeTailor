import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useResumeDetails } from "@/hooks/useResumeDetails";
import { useLibraryEducation } from "@/hooks/useLibraryEducation";
import { useLibraryExperiences } from "@/hooks/useLibraryExperiences";
import { useDateFormat } from "@/hooks/useDateFormat";
import { DateFormat, type DateFormatValue } from "@/models/common/DateFormat";
import type { ResumeDetailsResponse } from "@/api/contracts/resumes/ResumeDetailsResponse";
import type { ResumeResponse } from "@/api/contracts/resumes/ResumeResponse";
import type { LibraryEducationResponse } from "@/api/contracts/education/LibraryEducationResponse";
import type { LibraryExperienceResponse } from "@/api/contracts/library/LibraryExperienceResponse";

import { resolveEducation } from "../resolvers/resolveEducation";
import { resolveExperiences } from "../resolvers/resolveExperience";
import { useLibraryHeader } from "@/hooks/useLibraryHeader";

const EMPTY_EDUCATION: LibraryEducationResponse[] = [];
const EMPTY_EXPERIENCES: LibraryExperienceResponse[] = [];

export type ResumeEditorDemoData = {
  resumeDetails: ResumeDetailsResponse;
  availableEducation: LibraryEducationResponse[];
  availableLibraryExperiences: LibraryExperienceResponse[];
  librarySummary: string | null;
};

export type ResumeEditorSource =
  | { mode?: "standard"; resumeId: number }
  | { mode: "demo"; demoData: ResumeEditorDemoData };

type EditorData = Omit<ResumeEditorDemoData, "resumeDetails"> & {
  mode: "standard" | "demo";
  resumeId: number;
  resumeDetails: ResumeDetailsResponse | undefined;
  isLoading: boolean;
  error: Error | null;
  dateFormat: DateFormatValue;
};

const useResumeEditorDataValue = ({
  mode,
  resumeId,
  resumeDetails,
  availableEducation,
  availableLibraryExperiences,
  librarySummary,
  isLoading,
  error,
  dateFormat,
}: EditorData) => {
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
      mode,
      resumeId,
      resumeDetails,
      baseResume,
      setSavedResume,
      availableEducation,
      availableLibraryExperiences,
      librarySummary,
      educationMapping,
      experienceMapping,
      isLoading,
      error,
      dateFormat,
    }),
    [
      mode,
      resumeId,
      resumeDetails,
      baseResume,
      availableEducation,
      availableLibraryExperiences,
      librarySummary,
      educationMapping,
      experienceMapping,
      isLoading,
      error,
      dateFormat,
    ],
  );
};

type ResumeEditorDataContextValue = ReturnType<typeof useResumeEditorDataValue>;

const ResumeEditorDataContext =
  createContext<ResumeEditorDataContextValue | null>(null);

// The shared provider only receives data; it does not fetch it.
const ResumeEditorDataStateProvider = ({
  children,
  ...data
}: EditorData & { children: ReactNode }) => {
  const value = useResumeEditorDataValue(data);

  return (
    <ResumeEditorDataContext.Provider value={value}>
      {children}
    </ResumeEditorDataContext.Provider>
  );
};

const ApiResumeEditorDataProvider = ({
  resumeId,
  children,
}: {
  resumeId: number;
  children: ReactNode;
}) => {
  const { data: resumeDetails, isLoading, error } = useResumeDetails(resumeId);
  const { data: availableEducation = EMPTY_EDUCATION } = useLibraryEducation();
  const { data: availableLibraryExperiences = EMPTY_EXPERIENCES } =
    useLibraryExperiences();
  const { dateFormat } = useDateFormat();
  const { data: libraryHeader } = useLibraryHeader();

  return (
    <ResumeEditorDataStateProvider
      mode="standard"
      resumeId={resumeId}
      resumeDetails={resumeDetails}
      availableEducation={availableEducation}
      availableLibraryExperiences={availableLibraryExperiences}
      librarySummary={libraryHeader?.summary?.trim() || null}
      isLoading={isLoading}
      error={error}
      dateFormat={dateFormat}
    >
      {children}
    </ResumeEditorDataStateProvider>
  );
};

export const ResumeEditorDataProvider = (
  props: ResumeEditorSource & { children: ReactNode },
) => {
  if (props.mode === "demo") {
    return (
      <ResumeEditorDataStateProvider
        {...props.demoData}
        mode="demo"
        resumeId={props.demoData.resumeDetails.resume.id ?? 0}
        isLoading={false}
        error={null}
        dateFormat={DateFormat.MMM_YYYY}
      >
        {props.children}
      </ResumeEditorDataStateProvider>
    );
  }

  return (
    <ApiResumeEditorDataProvider resumeId={props.resumeId}>
      {props.children}
    </ApiResumeEditorDataProvider>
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
