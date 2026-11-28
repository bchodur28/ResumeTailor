import ButtonContainer from "../../../components/ui/buttons/ButtonContainer";

import AddEducationDropdown from "./toolbar/AddEducationDropdown";
import AddCertificationDropdown from "./toolbar/AddCertificationDropdown";
import AddProjectDropdown from "./toolbar/AddProjectDropdown";
import FontSizeDropdown from "./toolbar/FontSizeDropdown";
import FontFamilyDropdown from "./toolbar/FontFamilyDropdown";

const ResumeEditorToolbar = () => {
  return (
    <div className="flex justify-center gap-4 w-full">
      <ButtonContainer hasStyle={true} isRelative={true} align="space-between">
        <AddEducationDropdown />

        <AddCertificationDropdown />

        <AddProjectDropdown />

        <FontSizeDropdown
          label="Title"
          field="appearance.titleFontSize"
          sizes={[16, 17, 18, 19, 20]}
          fallbackSize={16}
        />

        <FontSizeDropdown
          label="Sections"
          field="appearance.sectionHeaderFontSize"
          sizes={[14, 15, 16, 17, 18, 19, 20]}
          fallbackSize={14}
        />

        <FontSizeDropdown
          label="Main"
          field="appearance.mainBodyFontSize"
          sizes={[10, 11, 12]}
          fallbackSize={10}
        />

        <FontFamilyDropdown />
      </ButtonContainer>
    </div>
  );
};

export default ResumeEditorToolbar;
