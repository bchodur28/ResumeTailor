import DropdownButton from "@/components/ui/buttons/DropdownButton";
import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useAvailableEducation } from "@/features/resume-editor/hooks/selectors/useResumeEducation";
import { Book } from "react-bootstrap-icons";

const AddEducationDropdown = () => {
  const availableEducation = useAvailableEducation();

  const {
    education: { addEducation },
  } = useResumeEditorActions();

  if (availableEducation.length === 0) {
    return null;
  }

  return (
    <DropdownButton
      label="Add Education"
      iconComponent={() => <Book size={20} />}
      styleType="filter"
      labelSlideOut
      closeOnClick
      hideIconOnMobile
    >
      <DropdownActions
        actions={availableEducation.map((education) => ({
          label: education.institutionName,
          onClick: () => addEducation(education.libraryEducationId),
        }))}
      />
    </DropdownButton>
  );
};

export default AddEducationDropdown;
