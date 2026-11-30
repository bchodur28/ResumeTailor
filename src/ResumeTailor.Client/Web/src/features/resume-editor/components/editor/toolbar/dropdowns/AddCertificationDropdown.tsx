import { PatchCheck } from "react-bootstrap-icons";

import DropdownButton from "../../../../components/ui/buttons/DropdownButton";
import DropdownActions from "../../../../components/ui/dropdowns/DropdownActions";

import { useResumeEditorActions } from "../../contexts/ResumeEditorActionsContext";
import { useAvailableCertifications } from "../../hooks/selectors/useResumeEducation";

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
