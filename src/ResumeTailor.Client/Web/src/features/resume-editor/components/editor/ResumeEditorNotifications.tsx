import Message from "@/components/ui/feedback/Message";
import { useState } from "react";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";
import { useResumeEditorPersistence } from "../../contexts/ResumeEditorPersistenceContext";

const ResumeEditorNotifications = () => {
  const { baseResume, mode } = useResumeEditorData();

  const {
    persistence: { isSavedSuccessfully, dismissSaveStatus },
    pdf,
  } = useResumeEditorPersistence();

  const [deletedBulletsWarning, setDeletedBulletsWarning] = useState(
    () =>
      baseResume?.experiences.some((experience) =>
        experience.bullets.some((bullet) => bullet.isSourceDeleted),
      ) ?? false,
  );

  return (
    <>
      {isSavedSuccessfully === true && (
        <Message
          type="success"
          message={
            mode === "demo"
              ? "Demo changes saved for this session."
              : "Your resume has been saved successfully."
          }
          onClose={dismissSaveStatus}
        />
      )}

      {isSavedSuccessfully === false && (
        <Message
          type="error"
          message="Failed to save your resume."
          onClose={dismissSaveStatus}
        />
      )}

      {pdf?.downloadError && (
        <Message
          type="error"
          message={pdf.downloadError}
          onClose={pdf.dismissDownloadError}
        />
      )}

      {deletedBulletsWarning && (
        <Message
          type="warning"
          message="Some bullets in this resume were deleted from your bullet library. They are marked with a red warning icon in the editor and will appear normally in the final resume. If you remove one from this resume, it cannot be restored unless you recreate it."
          onClose={() => setDeletedBulletsWarning(false)}
        />
      )}
    </>
  );
};

export default ResumeEditorNotifications;
