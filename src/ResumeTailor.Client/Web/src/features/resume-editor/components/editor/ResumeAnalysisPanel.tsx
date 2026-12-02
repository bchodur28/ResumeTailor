import Card from "@/components/ui/Card";
import RatingBar from "@/components/ui/feedback/RatingBar";
import ListItem from "@/components/ui/lists/ListItem";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";
import Heading from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";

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
        <Heading as="h3" variant="subsection" className="primary-color-300">
          AI Summary
        </Heading>

        <Text variant="body" className="leading-relaxed">
          {aiAnalysis?.summary}
        </Text>
      </Card>

      <Card className="w-full">
        <Heading as="h3" variant="subsection" className="primary-color-300">
          Alternative Bullets
        </Heading>

        <ul>
          {alternativeBullets.map((bullet) => (
            <ListItem key={bullet.id} content={bullet.aiAlternativeValue!} />
          ))}
        </ul>
      </Card>

      <Card className="w-full flex flex-col gap-6">
        <div>
          <Heading as="h3" variant="subsection" className="primary-color-300">
            Strengths
          </Heading>

          <ul>
            {aiAnalysis?.strengths?.map((strength, index) => (
              <ListItem key={index} content={strength} />
            ))}
          </ul>
        </div>

        <div>
          <Heading as="h3" variant="subsection" className="primary-color-300">
            Weaknesses
          </Heading>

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
