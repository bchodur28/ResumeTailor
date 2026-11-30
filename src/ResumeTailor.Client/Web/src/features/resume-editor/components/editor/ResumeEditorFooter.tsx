import Button from "../../../components/ui/buttons/Button";

import { useResumeEditorPersistence } from "../contexts/ResumeEditorPersistenceContext";
import { useResumeEditorInteraction } from "../contexts/ResumeEditorInteractionContext";

const ResumeEditorFooter = () => {
  const { closeEditor } = useResumeEditorInteraction();
  const {
    persistence: {
      saveResume,
      discardChanges,
      revertLastSave,
      isDirty,
      isSaving,
      pendingAction,
      canRevert,
    },
    pdf: { downloadPdf, isDownloading },
  } = useResumeEditorPersistence();

  const handleSave = async () => {
    closeEditor();
    await saveResume();
  };

  const handleDiscard = () => {
    closeEditor();
    discardChanges();
  };

  const handleRevert = async () => {
    closeEditor();
    await revertLastSave();
  };

  return (
    <div className="flex justify-center mx-auto w-full gap-4 max-[1600px]:justify-center">
      <Button
        label="Discard Changes"
        onClick={handleDiscard}
        disabled={!isDirty || isSaving}
        styleType="plain"
      />

      <Button
        label={pendingAction === "revert" ? "Reverting..." : "Revert Last Save"}
        onClick={handleRevert}
        disabled={!canRevert || isSaving}
        styleType="plain"
      />

      <Button
        label={isDownloading ? "Downloading..." : "Download PDF"}
        onClick={downloadPdf}
        disabled={isSaving || isDownloading}
      />

      <Button
        label={pendingAction === "save" ? "Saving..." : "Save Resume"}
        onClick={handleSave}
        disabled={!isDirty || isSaving}
      />
    </div>
  );
};

export default ResumeEditorFooter;
