import {
  ArrowUp,
  ArrowDown,
  ArrowRepeat,
  Trash3,
  ArrowLeftRight,
  ExclamationTriangle,
} from "react-bootstrap-icons";

import styles from "../Resume.module.css";

import Toolbar, { type ToolbarAction } from "@/components/ui/toolbar/Toolbar";

import SearchableDropdownActions from "@/components/ui/dropdowns/SearchableDropdownActions";
import { useResumeEditorInteraction } from "@/features/resume-editor/contexts/ResumeEditorInteractionContext";
import type { ResolvedBullet } from "@/models/Experience/ResolvedBullets";

type EditableBulletProps = {
  item: ResolvedBullet;
  additionalBullets: ResolvedBullet[];
  libraryExperienceId: number;
  companyIndex: number;
  bulletIndex: number;
  isLastBullet: boolean;
  isFirstBullet: boolean;

  onBulletReplace: (newLibraryBulletId: number) => void;
  onBulletAlternativeChange: (
    libraryExperienceId: number,
    libraryBulletId: number,
    useAiAlternative: boolean,
  ) => void;

  onBulletMoveUp: () => void;
  onBulletMoveDown: () => void;
  onBulletRemove: () => void;
};

const EditableBullet = ({
  item,
  additionalBullets,
  libraryExperienceId,
  companyIndex,
  bulletIndex,
  isLastBullet,
  isFirstBullet,
  onBulletReplace,
  onBulletMoveUp,
  onBulletMoveDown,
  onBulletRemove,
  onBulletAlternativeChange,
}: EditableBulletProps) => {
  const { activeEditorId, toggleEditor, closeEditor } =
    useResumeEditorInteraction();

  const bulletId = item.resumeBulletId ?? item.libraryBulletId ?? bulletIndex;

  const editorId = `bullet:${companyIndex}:${bulletId}`;

  const isEditing = activeEditorId === editorId;
  const isLocked = activeEditorId !== null && !isEditing;

  const hasAlternative = item.aiAlternativeValue !== null;

  const handleBulletSwapWithAlternative = () => {
    onBulletAlternativeChange(
      libraryExperienceId,
      item.libraryBulletId,
      !item.useAiAlternative,
    );
  };

  const toolbarActions: ToolbarAction[] = [
    {
      actionId: "delete-bullet",
      label: "Delete",
      iconComponent: Trash3,
      className: "danger-color",
      onClick: () => {
        onBulletRemove();
        closeEditor();
      },
    },
    ...(additionalBullets.length > 0
      ? [
          {
            actionId: "replace-bullet",
            label: "Replace",
            iconComponent: ArrowLeftRight,
            children: (close: () => void) => (
              <div data-resume-dropdown>
                <SearchableDropdownActions
                  actions={additionalBullets.map((bullet) => ({
                    label: bullet.value,
                    onClick: () => {
                      onBulletReplace(bullet.libraryBulletId);
                      close();
                    },
                  }))}
                />
              </div>
            ),
          },
        ]
      : []),
    ...(hasAlternative
      ? [
          {
            actionId: "swap-alternative",
            label: item.useAiAlternative ? "Use Original" : "Use Alternative",
            iconComponent: ArrowRepeat,
            onClick: handleBulletSwapWithAlternative,
          },
        ]
      : []),
    ...(!isFirstBullet
      ? [
          {
            actionId: "move-bullet-up",
            label: "Move Up",
            iconComponent: ArrowUp,
            onClick: onBulletMoveUp,
          },
        ]
      : []),
    ...(!isLastBullet
      ? [
          {
            actionId: "move-bullet-down",
            label: "Move Down",
            iconComponent: ArrowDown,
            onClick: onBulletMoveDown,
          },
        ]
      : []),
  ];

  return (
    <li
      data-resume-editor-active={isEditing}
      className={`${styles.editableBulletContainer} ${
        isEditing ? styles.editableBulletContainerActive : ""
      }`}
    >
      <button
        type="button"
        aria-disabled={isLocked}
        className={`${styles.bulletListItem} ${
          isEditing ? styles.bulletListItemActive : ""
        } ${isLocked ? styles.editableControlLocked : ""}`}
        onClick={(e) => {
          e.stopPropagation();

          if (isLocked) return;

          toggleEditor(editorId);
        }}
      >
        <div className="flex items-center gap-2">
          {item.isSourceDeleted && (
            <ExclamationTriangle
              size={20}
              className="danger-color-darker shrink-0 mt-px"
              title="This bullet has been deleted. Removing this bullet is permanent."
            />
          )}
          {item.value}
        </div>
      </button>

      {isEditing && (
        <div
          className={`${styles.editControls} ${styles.editControlsBullet} ${styles.resumeEditorControls}`}
        >
          <Toolbar actions={toolbarActions} />
        </div>
      )}
    </li>
  );
};

export default EditableBullet;
