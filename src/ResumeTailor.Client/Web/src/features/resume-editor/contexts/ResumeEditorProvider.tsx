import { type ReactNode } from "react";
import { FormProvider, useForm } from "react-hook-form";
import type { UpdateResumeRequest } from "../../../api/contracts/resumes/UpdateResumeRequest";
import { ResumeEditorActionsProvider } from "./ResumeEditorActionsContext";
import { ResumeEditorDataProvider } from "./ResumeEditorDataContext";
import { ResumeEditorPersistenceProvider } from "./ResumeEditorPersistenceContext";
import { ResumeEditorInteractionProvider } from "./ResumeEditorInteractionContext";

type ResumeEditorProviderProps = {
  resumeId: number;
  children: ReactNode;
};

export const ResumeEditorProvider = ({
  resumeId,
  children,
}: ResumeEditorProviderProps) => {
  const methods = useForm<UpdateResumeRequest>({
    defaultValues: {
      name: "",
      education: [],
      experiences: [],
      appearance: {
        titleFontSize: 11,
        sectionHeaderFontSize: 10,
        mainBodyFontSize: 11,
        fontFamily: "calibri, sans-serif",
        fontColor: "#000000",
        topHeaderAlignment: "left",
        hideCertificationIssuer: false,
      },
    },
  });

  return (
    <FormProvider {...methods}>
      <ResumeEditorDataProvider resumeId={resumeId}>
        <ResumeEditorActionsProvider>
          <ResumeEditorPersistenceProvider>
            <ResumeEditorInteractionProvider>
              {children}
            </ResumeEditorInteractionProvider>
          </ResumeEditorPersistenceProvider>
        </ResumeEditorActionsProvider>
      </ResumeEditorDataProvider>
    </FormProvider>
  );
};
