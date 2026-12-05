import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useAvailableEducation } from "@/features/resume-editor/hooks/selectors/useResumeEducation";

const AddCertificationDropdown = () => {
  const { availableCertifications } = useAvailableEducation();

  const {
    education: { addEducation },
  } = useResumeEditorActions();

  return (
    <DropdownActions
      actions={availableCertifications.map((certification) => ({
        label: certification.institutionName,
        onClick: () => addEducation(certification.libraryEducationId),
      }))}
    />
  );
};

export default AddCertificationDropdown;
