import { createContext, useContext, type ReactNode } from "react";
import { useUpdateResume } from "@/hooks/useUpdateResume";
import { useResumeEditorData } from "./ResumeEditorDataContext";
import {
  useResumePersistence,
  type PersistResume,
} from "../hooks/useResumePersistence";
import { useResumePdf } from "../hooks/useResumePdf";
import { mapResumeToRequest } from "../mappers/mapResumeToRequest";

type ResumeEditorPersistenceContextValue = {
  persistence: ReturnType<typeof useResumePersistence>;
  pdf: ReturnType<typeof useResumePdf> | null;
};

const ResumeEditorPersistenceContext =
  createContext<ResumeEditorPersistenceContextValue | null>(null);

type ProviderProps = { children: ReactNode };

const ApiResumeEditorPersistenceProvider = ({ children }: ProviderProps) => {
  const { resumeId } = useResumeEditorData();
  const updateResumeMutation = useUpdateResume(resumeId);

  const persistence = useResumePersistence(async (values) => {
    const updatedDetails = await updateResumeMutation.mutateAsync(values);

    return {
      formData: mapResumeToRequest(updatedDetails.resume),
      savedResume: updatedDetails.resume,
    };
  });

  const pdf = useResumePdf();

  return (
    <ResumeEditorPersistenceContext.Provider value={{ persistence, pdf }}>
      {children}
    </ResumeEditorPersistenceContext.Provider>
  );
};

// A demo saves form snapshots, not server-side resume entities.
const persistDemo: PersistResume = async (values) => ({
  formData: structuredClone(values),
});

const DemoResumeEditorPersistenceProvider = ({ children }: ProviderProps) => {
  const persistence = useResumePersistence(persistDemo);

  return (
    <ResumeEditorPersistenceContext.Provider value={{ persistence, pdf: null }}>
      {children}
    </ResumeEditorPersistenceContext.Provider>
  );
};

export const ResumeEditorPersistenceProvider = ({
  children,
}: ProviderProps) => {
  const { mode } = useResumeEditorData();

  return mode === "demo" ? (
    <DemoResumeEditorPersistenceProvider>
      {children}
    </DemoResumeEditorPersistenceProvider>
  ) : (
    <ApiResumeEditorPersistenceProvider>
      {children}
    </ApiResumeEditorPersistenceProvider>
  );
};

export const useResumeEditorPersistence = () => {
  const context = useContext(ResumeEditorPersistenceContext);

  if (!context) {
    throw new Error(
      "useResumeEditorPersistence must be used within ResumeEditorPersistenceProvider",
    );
  }

  return context;
};
