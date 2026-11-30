import DropdownButton from "@/components/ui/buttons/DropdownButton";
import DropdownActions from "@/components/ui/dropdowns/DropdownActions";
import { useResumeEditorActions } from "@/features/resume-editor/contexts/ResumeEditorActionsContext";
import { useAvailableCertifications } from "@/features/resume-editor/hooks/selectors/useResumeEducation";
import { PatchCheck } from "react-bootstrap-icons";

const AddCertificationDropdown = () => {
  const availableCertifications = useAvailableCertifications();

  const {
    education: { addEducation },
  } = useResumeEditorActions();

  if (availableCertifications.length === 0) {
    return null;
  }

  return (
    <DropdownButton
      label="Add Certification"
      iconComponent={() => <PatchCheck size={20} />}
      styleType="filter"
      labelSlideOut
    >
      <DropdownActions
        actions={availableCertifications.map((certification) => ({
          label: certification.institutionName,
          onClick: () => addEducation(certification.libraryEducationId),
        }))}
      />
    </DropdownButton>
  );
};

export default AddCertificationDropdown;
