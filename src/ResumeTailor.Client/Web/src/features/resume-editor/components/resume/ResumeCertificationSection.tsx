import { Trash3, ArrowLeftRight, Eye, EyeSlash } from "react-bootstrap-icons";

import type { ResolvedEducation } from "../../../../models/education/ResolvedEducation";

import { useResumeEditorActions } from "../../contexts/ResumeEditorActionsContext";
import { useDateFormat } from "../../../../hooks/useDateFormat";

import Section from "../../../../components/resume/Section";
import EditableInnerSection from "../../EditableInnerSection";
import TwoColumn from "../../../../components/resume/TwoColumn";
import { useResumeAppearanceActions } from "../../hooks/actions/useResumeAppearanceActions";
import { useResumeEditorInteraction } from "../../contexts/ResumeEditorInteractionContext";

type ResumeCertificationSectionProps = {
  education: ResolvedEducation[];
  hideCertificationIssuer: boolean;
};

const ResumeCertificationSection = ({
  education,
  hideCertificationIssuer,
}: ResumeCertificationSectionProps) => {
  const { formatDate } = useDateFormat();
  const { closeEditor } = useResumeEditorInteraction();

  const {
    education: { removeEducation, replaceEducation },
  } = useResumeEditorActions();

  const { changeHideCertificationIssuer } = useResumeAppearanceActions();

  const selectedCertifications = education
    .filter((item) => item.useInResume && item.type === "certification")
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const availableCertifications = education
    .filter((item) => !item.useInResume && item.type === "certification")
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (selectedCertifications.length === 0) {
    return null;
  }

  return (
    <Section title="CERTIFICATIONS" topPtSpacing={8}>
      {selectedCertifications.map((certification, index) => (
        <EditableInnerSection
          key={certification.libraryEducationId}
          editorId={`certification:${certification.libraryEducationId}`}
          topPtSpacing={index === 0 ? 4 : 8}
          actions={[
            {
              label: "Remove",
              icon: () => <Trash3 size={20} className="danger-color" />,
              onClick: () => {
                removeEducation(certification.libraryEducationId);
                closeEditor();
              },
            },
            {
              label: hideCertificationIssuer
                ? "Show Certification Issuer"
                : "Hide Certification Issuer",

              icon: () =>
                hideCertificationIssuer ? (
                  <Eye size={20} />
                ) : (
                  <EyeSlash size={20} />
                ),

              onClick: () =>
                changeHideCertificationIssuer(!hideCertificationIssuer),
            },
            ...(availableCertifications.length === 0
              ? []
              : [
                  {
                    label: "Replace",
                    icon: () => <ArrowLeftRight size={20} />,
                    additionalActions: availableCertifications.map(
                      (replacement) => ({
                        label: replacement.institutionName,
                        onClick: () => {
                          replaceEducation(
                            certification.libraryEducationId,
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
            left={certification.qualification}
            right={
              certification.ended
                ? formatDate(certification.ended)
                : formatDate(certification.started) + " - Present"
            }
            isBold
          />

          {!hideCertificationIssuer && (
            <TwoColumn
              left={certification.institutionName}
              right={certification.fieldOfStudy ?? ""}
            />
          )}
        </EditableInnerSection>
      ))}
    </Section>
  );
};

export default ResumeCertificationSection;
