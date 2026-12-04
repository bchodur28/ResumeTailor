import ButtonContainer from "../../../../../components/ui/buttons/ButtonContainer";
import AccentColorDropdown from "./controls/AccentColorDropdown";
import AddCertificationDropdown from "./controls/AddCertificationDropdown";
import AddEducationDropdown from "./controls/AddEducationDropdown";
import AddProjectDropdown from "./controls/AddProjectDropdown";
import AddSummary from "./controls/MainSummaryButtons";
import FontFamilyDropdown from "./controls/FontFamilyDropdown";
import FontSizeDropdown from "./controls/FontSizeDropdown";

const ResumeEditorToolbar = () => {
  return (
    <div className="flex justify-center-safe gap-4 w-full">
      <ButtonContainer hasStyle={true} isRelative={true} align="space-between">
        <AddEducationDropdown />

        <AddCertificationDropdown />

        <AddProjectDropdown />

        <AddSummary />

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
        <AccentColorDropdown />
      </ButtonContainer>
    </div>
  );
};

export default ResumeEditorToolbar;
