import { type ReactNode } from "react";
import { FormProvider, useForm } from "react-hook-form";
import type { UpdateResumeRequest } from "../../../api/contracts/resumes/UpdateResumeRequest";
import { ResumeEditorActionsProvider } from "./ResumeEditorActionsContext";
import {
  ResumeEditorDataProvider,
  type ResumeEditorSource,
} from "./ResumeEditorDataContext";
import { ResumeEditorPersistenceProvider } from "./ResumeEditorPersistenceContext";
import { ResumeEditorInteractionProvider } from "./ResumeEditorInteractionContext";

type ResumeEditorProviderProps = ResumeEditorSource & {
  children: ReactNode;
};

export const ResumeEditorProvider = ({
  children,
  ...source
}: ResumeEditorProviderProps) => {
  const methods = useForm<UpdateResumeRequest>({
    defaultValues: {
      name: "",
      summary: "",
      education: [],
      experiences: [],
      appearance: {
        titleFontSize: 11,
        sectionHeaderFontSize: 10,
        mainBodyFontSize: 11,
        fontFamily: "Carlito",
        fontColor: "#000000",
        topHeaderAlignment: "left",
        hideCertificationIssuer: false,
      },
    },
  });

  return (
    <FormProvider {...methods}>
      <ResumeEditorDataProvider {...source}>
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
