import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  ArrowRepeat,
  Trash3,
  ArrowLeftRight,
  ExclamationTriangle,
} from "react-bootstrap-icons";
import styles from "../Resume.module.css";
import Button from "@/components/ui/buttons/Button";
import ButtonContainer from "@/components/ui/buttons/ButtonContainer";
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

  const isLocked = activeEditorId !== null && activeEditorId !== editorId;

  const hasAlternative = item.aiAlternativeValue !== null;

  const [isReplaceOpen, setIsReplaceOpen] = useState(false);

  useEffect(() => {
    if (!isEditing) {
      setIsReplaceOpen(false);
    }
  }, [isEditing]);

  const handleBulletSwapWithAlternative = () => {
    onBulletAlternativeChange(
      libraryExperienceId,
      item.libraryBulletId,
      !item.useAiAlternative,
    );
  };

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

          if (isLocked) {
            return;
          }

          setIsReplaceOpen(false);
          toggleEditor(editorId);
        }}
      >
        <div className="flex items-center gap-2 ">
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
          <ButtonContainer
            hasStyle={true}
            isRelative={true}
            align="space-between"
          >
            <Button
              label="Delete"
              styleType="filter"
              labelSlideOut={true}
              hideIconOnMobile
              iconComponent={() => (
                <Trash3 size={20} className="danger-color" />
              )}
              onClick={() => {
                onBulletRemove();
                closeEditor();
              }}
            />

            <Button
              label="Replace"
              iconComponent={() => <ArrowLeftRight size={20} />}
              styleType="filter"
              labelSlideOut={true}
              hideIconOnMobile
              onClick={() => setIsReplaceOpen((prev) => !prev)}
            />

            {hasAlternative && (
              <Button
                label={
                  item.useAiAlternative ? "Use Original" : "Use Alternative"
                }
                iconComponent={() => <ArrowRepeat size={20} />}
                onClick={() => handleBulletSwapWithAlternative()}
                styleType="filter"
                labelSlideOut={true}
                hideIconOnMobile
              />
            )}

            {!isFirstBullet && (
              <Button
                label="Move Up"
                iconComponent={() => <ArrowUp size={20} />}
                onClick={onBulletMoveUp}
                styleType="filter"
                labelSlideOut={true}
                hideIconOnMobile
              />
            )}

            {!isLastBullet && (
              <Button
                label="Move Down"
                iconComponent={() => <ArrowDown size={20} />}
                onClick={onBulletMoveDown}
                styleType="filter"
                labelSlideOut={true}
                hideIconOnMobile
              />
            )}
          </ButtonContainer>

          {isReplaceOpen && (
            <div className={styles.editControlsDropdown} data-resume-dropdown>
              <SearchableDropdownActions
                actions={additionalBullets.map((bullet) => ({
                  label: bullet.value,
                  onClick: () => {
                    onBulletReplace(bullet.libraryBulletId);
                    setIsReplaceOpen(false);
                  },
                }))}
              />
            </div>
          )}
        </div>
      )}
    </li>
  );
};

export default EditableBullet;
