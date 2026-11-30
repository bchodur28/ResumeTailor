import ResumeEditorNotifications from "./ResumeEditorNotifications";
import ResumeEditorToolbar from "./toolbar/ResumeEditorToolbar";
import ResumeEditorFooter from "./ResumeEditorFooter";
import ResumeAnalysisPanel from "./ResumeAnalysisPanel";
import ScaledResumePreview from "./ScaledResumePreview";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";
import { useResumeEditorPersistence } from "../../contexts/ResumeEditorPersistenceContext";
import Loading from "../../../../components/ui/feedback/Loading";
import Resume from "../resume/Resume";

const ResumeEditorLayout = () => {
  const { resumeDetails, baseResume, isLoading, error } = useResumeEditorData();

  const {
    persistence: { isInitialized, isSaving },
  } = useResumeEditorPersistence();

  if (!isInitialized) {
    if (isLoading) {
      return <Loading />;
    }

    if (error) {
      return <div>Error loading resume details: {error.message}</div>;
    }

    if (!resumeDetails) {
      return <h1>Resume not found</h1>;
    }

    return <Loading />;
  }

  if (!baseResume) {
    return <h1>Resume not found</h1>;
  }

  return (
    <div className="flex w-full min-w-0 items-start gap-6 max-[1600px]:flex-col">
      {/* Resume editing area */}
      <div className="flex flex-col gap-4 justify-center items-center w-full min-w-0">
        <ResumeEditorNotifications />

        <div
          inert={isSaving}
          className="flex flex-col items-center gap-4 w-full min-w-0"
        >
          <ResumeEditorToolbar />

          <ScaledResumePreview>
            <div className="resume-preview">
              <Resume />
            </div>
          </ScaledResumePreview>
        </div>

        <ResumeEditorFooter />
      </div>

      {/* AI analysis area */}
      <ResumeAnalysisPanel />
    </div>
  );
};

export default ResumeEditorLayout;
