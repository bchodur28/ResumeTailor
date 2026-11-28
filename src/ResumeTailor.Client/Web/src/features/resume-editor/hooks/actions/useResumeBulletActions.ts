import { useFormContext } from "react-hook-form";
import type { UpdateResumeRequest } from "../../../../api/contracts/resumes/UpdateResumeRequest";

export const useResumeBulletActions = () => {
  const { getValues, setValue } = useFormContext<UpdateResumeRequest>();

  const getExperienceIndex = (libraryExperienceId: number) => {
    return getValues("experiences").findIndex(
      (experience) => experience.libraryExperienceId === libraryExperienceId,
    );
  };

  const replaceBullet = (
    libraryExperienceId: number,
    currentLibraryBulletId: number,
    newLibraryBulletId: number,
  ) => {
    const experienceIndex = getExperienceIndex(libraryExperienceId);

    if (experienceIndex === -1) return;

    const path = `experiences.${experienceIndex}.bullets` as const;
    const bullets = getValues(path);

    const bulletIndex = bullets.findIndex(
      (bullet) => bullet.libraryBulletId === currentLibraryBulletId,
    );

    if (bulletIndex === -1) return;

    // Prevent duplicate bullet selections.
    if (
      bullets.some(
        (bullet, index) =>
          index !== bulletIndex &&
          bullet.libraryBulletId === newLibraryBulletId,
      )
    ) {
      return;
    }

    setValue(
      `experiences.${experienceIndex}.bullets.${bulletIndex}`,
      {
        ...bullets[bulletIndex],
        libraryBulletId: newLibraryBulletId,
        useAiAlternative: false,
      },
      { shouldDirty: true },
    );
  };

  const changeBulletAlternative = (
    libraryExperienceId: number,
    libraryBulletId: number,
    useAiAlternative: boolean,
  ) => {
    const experienceIndex = getExperienceIndex(libraryExperienceId);

    if (experienceIndex === -1) return;

    const bullets = getValues(`experiences.${experienceIndex}.bullets`);

    const bulletIndex = bullets.findIndex(
      (bullet) => bullet.libraryBulletId === libraryBulletId,
    );

    if (bulletIndex === -1) return;

    setValue(
      `experiences.${experienceIndex}.bullets.${bulletIndex}.useAiAlternative`,
      useAiAlternative,
      { shouldDirty: true },
    );
  };

  const addBullet = (libraryExperienceId: number, libraryBulletId: number) => {
    const experienceIndex = getExperienceIndex(libraryExperienceId);

    if (experienceIndex === -1) return;

    const path = `experiences.${experienceIndex}.bullets` as const;
    const bullets = getValues(path);

    if (bullets.some((bullet) => bullet.libraryBulletId === libraryBulletId)) {
      return;
    }

    setValue(
      path,
      [
        ...bullets,
        {
          id: null,
          libraryBulletId,
          sortOrder: bullets.length + 1,
          useAiAlternative: false,
        },
      ],
      { shouldDirty: true },
    );
  };

  const removeBullet = (
    libraryExperienceId: number,
    libraryBulletId: number,
  ) => {
    const experienceIndex = getExperienceIndex(libraryExperienceId);

    if (experienceIndex === -1) return;

    const path = `experiences.${experienceIndex}.bullets` as const;
    const bullets = getValues(path);

    const updatedBullets = bullets
      .filter((bullet) => bullet.libraryBulletId !== libraryBulletId)
      .map((bullet, index) => ({
        ...bullet,
        sortOrder: index + 1,
      }));

    setValue(path, updatedBullets, { shouldDirty: true });
  };

  const moveBullet = (
    libraryExperienceId: number,
    libraryBulletId: number,
    direction: -1 | 1,
  ) => {
    const experienceIndex = getExperienceIndex(libraryExperienceId);

    if (experienceIndex === -1) return;

    const path = `experiences.${experienceIndex}.bullets` as const;

    const bullets = [...getValues(path)].sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );

    const currentIndex = bullets.findIndex(
      (bullet) => bullet.libraryBulletId === libraryBulletId,
    );

    if (currentIndex === -1) return;

    const targetIndex = currentIndex + direction;

    if (targetIndex < 0 || targetIndex >= bullets.length) {
      return;
    }

    [bullets[currentIndex], bullets[targetIndex]] = [
      bullets[targetIndex],
      bullets[currentIndex],
    ];

    setValue(
      path,
      bullets.map((bullet, index) => ({
        ...bullet,
        sortOrder: index + 1,
      })),
      { shouldDirty: true },
    );
  };

  const moveBulletUp = (
    libraryExperienceId: number,
    libraryBulletId: number,
  ) => {
    moveBullet(libraryExperienceId, libraryBulletId, -1);
  };

  const moveBulletDown = (
    libraryExperienceId: number,
    libraryBulletId: number,
  ) => {
    moveBullet(libraryExperienceId, libraryBulletId, 1);
  };

  return {
    replaceBullet,
    changeBulletAlternative,
    addBullet,
    removeBullet,
    moveBulletUp,
    moveBulletDown,
  };
};
