import { Trash3 } from "react-bootstrap-icons";

import type { ResolvedExperience } from "../../../../models/Experience/ResolvedExperience";

import { useResumeEditorActions } from "../../contexts/ResumeEditorActionsContext";
import { useDateFormat } from "../../../../hooks/useDateFormat";

import Section from "../../../../components/resume/Section";
import InnerSection from "../../../../components/resume/InnerSection";
import EditableInnerSection from "../../EditableInnerSection";
import TwoColumn from "../../../../components/resume/TwoColumn";

type ResumeProjectSectionProps = {
  experiences: ResolvedExperience[];
};

const ResumeProjectSection = ({ experiences }: ResumeProjectSectionProps) => {
  const { formatDate } = useDateFormat();

  const {
    experiences: { removeExperience },
  } = useResumeEditorActions();

  const selectedProjects = experiences
    .filter(
      (experience) =>
        experience.useInResume && experience.type === "personalProject",
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (selectedProjects.length === 0) {
    return null;
  }

  return (
    <Section title="PROJECTS" topPtSpacing={8}>
      {selectedProjects.map((project, index) => (
        <EditableInnerSection
          key={project.libraryExperienceId}
          editorId={`project:${project.libraryExperienceId}`}
          topPtSpacing={index === 0 ? 4 : 8}
          actions={[
            {
              label: "Remove",
              icon: () => <Trash3 size={20} className="danger-color" />,
              onClick: () => removeExperience(project.libraryExperienceId),
              releaseLockOnClick: true,
            },
          ]}
        >
          <InnerSection topPtSpacing={0}>
            <TwoColumn
              left={project.title}
              right={
                formatDate(project.started) +
                " - " +
                (project.ended ? formatDate(project.ended) : "Present")
              }
              isBold
            />

            {project.summaries
              .filter((summary) => summary.useInResume)
              .map((summary) => (
                <InnerSection key={summary.librarySummaryId} topPtSpacing={4}>
                  <p className="pl-4">{summary.value}</p>
                </InnerSection>
              ))}

            {project.techStack && (
              <InnerSection topPtSpacing={4}>
                <p className="pl-4">
                  <b>Tech Stack:</b> {project.techStack}
                </p>
              </InnerSection>
            )}

            {project.link && (
              <InnerSection topPtSpacing={4}>
                <p className="pl-4">
                  <b>Link:</b> <a href={project.link}>{project.link}</a>
                </p>
              </InnerSection>
            )}
          </InnerSection>
        </EditableInnerSection>
      ))}
    </Section>
  );
};

export default ResumeProjectSection;
