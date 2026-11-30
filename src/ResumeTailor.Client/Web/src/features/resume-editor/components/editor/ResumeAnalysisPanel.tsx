import Card from "../../../../components/ui/Card";
import RatingBar from "../../../../components/ui/feedback/RatingBar";
import ListItem from "../../../../components/ui/lists/ListItem";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

const ResumeAnalysisPanel = () => {
  const { resumeDetails, baseResume } = useResumeEditorData();

  if (!baseResume) return null;

  const aiAnalysis = resumeDetails?.aiAnalysis;

  const alternativeBullets = baseResume.experiences.flatMap((experience) =>
    experience.bullets.filter((bullet) => bullet.aiAlternativeValue !== null),
  );

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <Card className="w-full">
        <RatingBar rating={resumeDetails?.resume.aiScore ?? 0} />
      </Card>

      <Card className="w-full">
        <h3 className="primary-color text-xl">AI Summary</h3>

        <p>{aiAnalysis?.summary}</p>
      </Card>

      <Card className="w-full">
        <h3 className="primary-color text-xl">Alternative Bullets</h3>

        <ul>
          {alternativeBullets.map((bullet) => (
            <ListItem key={bullet.id} content={bullet.aiAlternativeValue!} />
          ))}
        </ul>
      </Card>

      <Card className="w-full flex flex-col gap-6">
        <div>
          <h3 className="primary-color text-xl">Strengths</h3>

          <ul>
            {aiAnalysis?.strengths?.map((strength, index) => (
              <ListItem key={index} content={strength} />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="primary-color text-xl">Weaknesses</h3>

          <ul>
            {aiAnalysis?.weaknesses?.map((weakness, index) => (
              <ListItem key={index} content={weakness} />
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default ResumeAnalysisPanel;
