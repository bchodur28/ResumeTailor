import { createContext, useContext, type ReactNode } from "react";
import { useResumeEducationActions } from "../hooks/actions/useResumeEducationActions";
import { useResumeExperienceActions } from "../hooks/actions/useResumeExperienceActions";

type ResumeEditorActionsContextValue = {
  education: ReturnType<typeof useResumeEducationActions>;
  experiences: ReturnType<typeof useResumeExperienceActions>;
};

const ResumeEditorActionsContext =
  createContext<ResumeEditorActionsContextValue | null>(null);

type ResumeEditorActionsProviderProps = {
  children: ReactNode;
};

export const ResumeEditorActionsProvider = ({
  children,
}: ResumeEditorActionsProviderProps) => {
  const education = useResumeEducationActions();
  const experiences = useResumeExperienceActions();

  return (
    <ResumeEditorActionsContext.Provider
      value={{
        education,
        experiences,
      }}
    >
      {children}
    </ResumeEditorActionsContext.Provider>
  );
};

export const useResumeEditorActions = () => {
  const context = useContext(ResumeEditorActionsContext);

  if (!context) {
    throw new Error(
      "useResumeEditorActions must be used within ResumeEditorActionsProvider",
    );
  }

  return context;
};
