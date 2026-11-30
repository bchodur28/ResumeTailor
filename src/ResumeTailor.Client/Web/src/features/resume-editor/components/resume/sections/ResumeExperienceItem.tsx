import { Plus } from "react-bootstrap-icons";

import BulletList from "../BulletList";
import { useDateFormat } from "../../../../../hooks/useDateFormat";
import type { ResolvedExperience } from "../../../../../models/Experience/ResolvedExperience";
import EditableInnerSection from "../../../EditableInnerSection";
import { useResumeBulletActions } from "../../../hooks/actions/useResumeBulletActions";
import TwoColumn from "../parts/TwoColumn";

type ResumeExperienceItemProps = {
  experience: ResolvedExperience;
  index: number;
};

const ResumeExperienceItem = ({
  experience,
  index,
}: ResumeExperienceItemProps) => {
  const { formatDate } = useDateFormat();
  const { addBullet } = useResumeBulletActions();

  const selectedBullets = experience.bullets
    .filter((bullet) => bullet.useInResume)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const availableBullets = experience.bullets.filter(
    (bullet) => !bullet.useInResume,
  );

  const formattedDate =
    formatDate(experience.started) +
    " - " +
    (experience.ended ? formatDate(experience.ended) : "Present");

  return (
    <EditableInnerSection
      editorId={`company:${experience.libraryExperienceId}`}
      topPtSpacing={index === 0 ? 4 : 8}
      actions={[
        {
          label: "Add Bullet",
          icon: () => <Plus size={20} />,
          additionalActions: availableBullets.map((bullet) => ({
            label: bullet.value,
            onClick: () =>
              addBullet(experience.libraryExperienceId, bullet.libraryBulletId),
          })),
        },
      ]}
    >
      <TwoColumn
        left={experience.organization ?? ""}
        right={formattedDate}
        isBold
      />

      <TwoColumn
        left={experience.title}
        right={experience.location ?? "Remote"}
      />

      <BulletList
        bullets={selectedBullets}
        availableBullets={availableBullets}
        libraryExperienceId={experience.libraryExperienceId}
        companyIndex={index}
        topListPtSpacing={8}
        verticalItemPtSpacing={4}
      />
    </EditableInnerSection>
  );
};

export default ResumeExperienceItem;
