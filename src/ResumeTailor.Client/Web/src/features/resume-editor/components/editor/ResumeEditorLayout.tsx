import Loading from "@/components/ui/feedback/Loading";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";
import { useResumeEditorPersistence } from "../../contexts/ResumeEditorPersistenceContext";
import Resume from "../resume/Resume";
import ResumeAnalysisPanel from "./ResumeAnalysisPanel";
import ResumeEditorFooter from "./ResumeEditorFooter";
import ResumeEditorNotifications from "./ResumeEditorNotifications";
import ScaledResumePreview from "./ScaledResumePreview";
import ResumeEditorToolbar from "./toolbar/ResumeEditorToolbar";

type ResumeEditorLayoutProps = {
  embedded?: boolean;
};

const ResumeEditorLayout = ({ embedded = false }: ResumeEditorLayoutProps) => {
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
    <div className="@container w-full min-w-0">
      <div
        className={`grid w-full min-w-0 items-start gap-6 grid-cols-1 ${
          embedded
            ? "@min-[950px]:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]"
            : "@min-[1200px]:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]"
        }`}
      >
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
    </div>
  );
};

export default ResumeEditorLayout;
