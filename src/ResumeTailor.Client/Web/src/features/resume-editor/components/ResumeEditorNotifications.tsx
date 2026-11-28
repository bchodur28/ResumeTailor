import { useState } from "react";

import Message from "../../../components/ui/feedback/Message";

import { useResumeEditorData } from "../contexts/ResumeEditorDataContext";
import { useResumeEditorPersistence } from "../contexts/ResumeEditorPersistenceContext";

const ResumeEditorNotifications = () => {
  const { baseResume } = useResumeEditorData();

  const {
    persistence: { isSavedSuccessfully, dismissSaveStatus },
    pdf: { downloadError, dismissDownloadError },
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
          message="Your resume has been saved successfully."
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

      {downloadError && (
        <Message
          type="error"
          message={downloadError}
          onClose={dismissDownloadError}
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
