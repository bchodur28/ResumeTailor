import { useParams } from "react-router-dom";

import { ResumeEditorProvider } from "../../features/resume-editor/contexts/ResumeEditorProvider";

import ResumeEditorLayout from "../../features/resume-editor/components/ResumeEditorLayout";

const ResumeDetailsPage = () => {
  const { id } = useParams();
  const resumeId = Number(id);

  return (
    <ResumeEditorProvider key={resumeId} resumeId={resumeId}>
      <ResumeEditorLayout />
    </ResumeEditorProvider>
  );
};

export default ResumeDetailsPage;
