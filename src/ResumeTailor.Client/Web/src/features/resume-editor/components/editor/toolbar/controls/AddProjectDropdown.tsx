import DropdownButton from "@/components/ui/buttons/DropdownButton";
import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useAvailableProjects } from "@/features/resume-editor/hooks/selectors/useResumeExperience";
import { Folder2Open } from "react-bootstrap-icons";

const AddProjectDropdown = () => {
  const availableProjects = useAvailableProjects();

  const {
    experiences: { addExperience },
  } = useResumeEditorActions();

  if (availableProjects.length === 0) {
    return null;
  }

  return (
    <DropdownButton
      label="Add Project"
      iconComponent={() => <Folder2Open size={20} />}
      styleType="filter"
      labelSlideOut
      hideIconOnMobile
    >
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
    </DropdownButton>
  );
};

export default AddProjectDropdown;
