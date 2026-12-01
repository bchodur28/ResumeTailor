import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useResumeEditorInteraction } from "@/features/resume-editor/contexts/ResumeEditorInteractionContext";
import { useResumeEditorDateFormat } from "@/features/resume-editor/hooks/selectors/useResumeEditorDateFormat";
import type { ResolvedEducation } from "@/models/education/ResolvedEducation";
import { Trash3, ArrowLeftRight } from "react-bootstrap-icons";
import EditableInnerSection from "../parts/EditableInnerSection";
import Section from "../parts/Section";
import TwoColumn from "../parts/TwoColumn";

type ResumeEducationSectionProps = {
  education: ResolvedEducation[];
};

const ResumeEducationSection = ({ education }: ResumeEducationSectionProps) => {
  const { formatDate } = useResumeEditorDateFormat();
  const { closeEditor } = useResumeEditorInteraction();

  const {
    education: { removeEducation, replaceEducation },
  } = useResumeEditorActions();

  const selectedEducation = education
    .filter((item) => item.useInResume && item.type === "degree")
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const availableEducation = education
    .filter((item) => !item.useInResume && item.type === "degree")
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (selectedEducation.length === 0) {
    return null;
  }

  return (
    <Section title="EDUCATION" topPtSpacing={8}>
      {selectedEducation.map((item, index) => (
        <EditableInnerSection
          key={item.libraryEducationId}
          editorId={`education:${item.libraryEducationId}`}
          topPtSpacing={index === 0 ? 4 : 8}
          actions={[
            {
              label: "Remove",
              icon: () => <Trash3 size={20} className="danger-color" />,
              onClick: () => {
                removeEducation(item.libraryEducationId);
                closeEditor();
              },
            },
            ...(availableEducation.length === 0
              ? []
              : [
                  {
                    label: "Replace",
                    icon: () => <ArrowLeftRight size={20} />,
                    additionalActions: availableEducation.map(
                      (replacement) => ({
                        label: replacement.institutionName,
                        onClick: () => {
                          replaceEducation(
                            item.libraryEducationId,
                            replacement.libraryEducationId,
                          );
                          closeEditor();
                        },
                      }),
                    ),
                  },
                ]),
          ]}
        >
          <TwoColumn
            left={item.institutionName}
            right={
              item.ended
                ? formatDate(item.ended)
                : formatDate(item.started) + " - Present"
            }
            isBold
          />

          <TwoColumn
            left={item.qualification}
            right={item.fieldOfStudy ?? ""}
          />
        </EditableInnerSection>
      ))}
    </Section>
  );
};

export default ResumeEducationSection;
