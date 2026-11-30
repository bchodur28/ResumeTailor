import { useParams } from "react-router-dom";
import ResumeEditorLayout from "../features/resume-editor/components/editor/ResumeEditorLayout";
import { ResumeEditorProvider } from "../features/resume-editor/contexts/ResumeEditorProvider";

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
