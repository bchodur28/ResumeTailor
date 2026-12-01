import Button from "@/components/ui/buttons/Button";
import { useResumeEditorInteraction } from "../../contexts/ResumeEditorInteractionContext";
import { useResumeEditorPersistence } from "../../contexts/ResumeEditorPersistenceContext";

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
    pdf,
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
    <div className="flex flex-wrap justify-center mx-auto w-full gap-4 max-[1600px]:justify-center">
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

      {pdf && (
        <Button
          label={pdf.isDownloading ? "Downloading..." : "Download PDF"}
          onClick={pdf.downloadPdf}
          disabled={isSaving || pdf.isDownloading}
        />
      )}

      <Button
        label={pendingAction === "save" ? "Saving..." : "Save Resume"}
        onClick={handleSave}
        disabled={!isDirty || isSaving}
      />
    </div>
  );
};

export default ResumeEditorFooter;
