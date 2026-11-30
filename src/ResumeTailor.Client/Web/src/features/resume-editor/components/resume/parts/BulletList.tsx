import EditableBullet from "./EditableBullet";
import styles from "../../../components/resume/Resume.module.css";
import type { ResolvedBullet } from "../../../../../models/Experience/ResolvedBullets";
import { useResumeBulletActions } from "../../../hooks/actions/useResumeBulletActions";

type BulletListProps = {
  bullets: ResolvedBullet[];
  availableBullets: ResolvedBullet[];
  topListPtSpacing: number;
  verticalItemPtSpacing: number;
  companyIndex: number;
  libraryExperienceId: number;
};

const BulletList = ({
  bullets,
  availableBullets,
  topListPtSpacing = 1,
  verticalItemPtSpacing = 1,
  companyIndex,
  libraryExperienceId,
}: BulletListProps) => {
  const {
    replaceBullet,
    moveBulletUp,
    moveBulletDown,
    removeBullet,
    changeBulletAlternative,
  } = useResumeBulletActions();

  return (
    <ul
      className={styles.resumeBulletList}
      style={{
        paddingTop: `${topListPtSpacing}pt`,
        gap: `${verticalItemPtSpacing}pt`,
      }}
    >
      {bullets.map((item, index) => (
        <EditableBullet
          key={
            item.resumeBulletId != null
              ? `resume-${item.resumeBulletId}`
              : `library-${item.libraryBulletId}`
          }
          item={item}
          additionalBullets={availableBullets}
          libraryExperienceId={libraryExperienceId}
          companyIndex={companyIndex}
          bulletIndex={index}
          onBulletReplace={(newLibraryBulletId) =>
            replaceBullet(
              libraryExperienceId,
              item.libraryBulletId,
              newLibraryBulletId,
            )
          }
          onBulletMoveUp={() =>
            moveBulletUp(libraryExperienceId, item.libraryBulletId)
          }
          onBulletMoveDown={() =>
            moveBulletDown(libraryExperienceId, item.libraryBulletId)
          }
          onBulletRemove={() =>
            removeBullet(libraryExperienceId, item.libraryBulletId)
          }
          isLastBullet={index === bullets.length - 1}
          isFirstBullet={index === 0}
          onBulletAlternativeChange={changeBulletAlternative}
        />
      ))}
    </ul>
  );
};

export default BulletList;
