import styles from "../Resume.module.css";
import Toolbar from "@/components/ui/toolbar/Toolbar";
import type { ToolbarAction } from "@/components/ui/toolbar/Toolbar";
import SearchableDropdownActions from "@/components/ui/dropdowns/SearchableDropdownActions";
import { useResumeEditorInteraction } from "@/features/resume-editor/contexts/ResumeEditorInteractionContext";
import type { Icon } from "react-bootstrap-icons";

export type EditableInnerSectionAction = {
  label: string;
  icon: Icon;
  onClick?: () => void;
  releaseLockOnClick?: boolean;
  additionalActions?: {
    label: string;
    onClick: () => void;
  }[];
};

type EditableInnerSectionProps = {
  editorId: string;
  topPtSpacing: number;
  children: React.ReactNode;
  actions: EditableInnerSectionAction[];
};

const EditableInnerSection = ({
  editorId,
  topPtSpacing,
  children,
  actions,
}: EditableInnerSectionProps) => {
  const { activeEditorId, toggleEditor, closeEditor } =
    useResumeEditorInteraction();

  const isEditing = activeEditorId === editorId;
  const isLocked = activeEditorId !== null && !isEditing;

  const toolbarActions: ToolbarAction[] = actions.map((action) => ({
    actionId: action.label,
    label: action.label,
    iconComponent: action.icon,

    onClick: action.additionalActions
      ? undefined
      : () => {
          action.onClick?.();

          if (action.releaseLockOnClick) {
            closeEditor();
          }
        },

    children: action.additionalActions
      ? (close) => (
          <div data-resume-dropdown>
            <SearchableDropdownActions
              actions={action.additionalActions!.map((item) => ({
                label: item.label,
                onClick: () => {
                  item.onClick();
                  close();
                },
              }))}
            />
          </div>
        )
      : undefined,
  }));

  return (
    <div
      data-resume-editor-active={isEditing}
      className={`relative ${styles.editableInnerSectionContainer} ${
        isEditing ? styles.editableInnerSectionContainerActive : ""
      }`}
      style={{ paddingTop: `${topPtSpacing}pt` }}
    >
      <div
        className={`${styles.editableInnerSection} ${
          isEditing ? styles.editableInnerSectionAction : ""
        } ${isLocked ? styles.editableControlLocked : ""}`}
        onClick={(e) => {
          e.stopPropagation();

          if (isLocked) return;

          toggleEditor(editorId);
        }}
      >
        {children}
      </div>

      {isEditing && actions.length > 0 && (
        <div
          className={`${styles.editControls} ${styles.resumeEditorControls}`}
        >
          <Toolbar actions={toolbarActions} />
        </div>
      )}
    </div>
  );
};

export default EditableInnerSection;
