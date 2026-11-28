import { createContext, useContext, type ReactNode } from "react";

import { useResumePersistence } from "../hooks/useResumePersistence";
import { useResumePdf } from "../hooks/useResumePdf";

type ResumeEditorPersistenceContextValue = {
  persistence: ReturnType<typeof useResumePersistence>;
  pdf: ReturnType<typeof useResumePdf>;
};

const ResumeEditorPersistenceContext =
  createContext<ResumeEditorPersistenceContextValue | null>(null);

type ResumeEditorPersistenceProviderProps = {
  children: ReactNode;
};

export const ResumeEditorPersistenceProvider = ({
  children,
}: ResumeEditorPersistenceProviderProps) => {
  const persistence = useResumePersistence();
  const pdf = useResumePdf();

  return (
    <ResumeEditorPersistenceContext.Provider
      value={{
        persistence,
        pdf,
      }}
    >
      {children}
    </ResumeEditorPersistenceContext.Provider>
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
