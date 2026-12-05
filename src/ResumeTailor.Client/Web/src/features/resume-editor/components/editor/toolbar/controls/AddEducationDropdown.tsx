import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useAvailableEducation } from "@/features/resume-editor/hooks/selectors/useResumeEducation";

const AddEducationDropdown = () => {
  const { availableEducation } = useAvailableEducation();

  const {
    education: { addEducation },
  } = useResumeEditorActions();

  return (
    <DropdownActions
      actions={availableEducation.map((education) => ({
        label: education.institutionName,
        onClick: () => addEducation(education.libraryEducationId),
      }))}
    />
  );
};

export default AddEducationDropdown;
