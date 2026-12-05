import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useAvailableExperiences } from "@/features/resume-editor/hooks/selectors/useResumeExperiences";

const AddProjectDropdown = () => {
  const { availableProjectExperiences: availableProjects } =
    useAvailableExperiences();

  const {
    experiences: { addExperience },
  } = useResumeEditorActions();

  return (
    <DropdownActions
      actions={availableProjects.map((project) => ({
        label: project.title,
        onClick: () =>
          addExperience(
            project.libraryExperienceId,
            project.summaries[0]?.librarySummaryId ?? null,
          ),
      }))}
    />
  );
};

export default AddProjectDropdown;
