import { useRef, useState } from "react";
import type { LibraryExperienceRequest } from "../../../api/contracts/library/LibraryExperienceRequest";
import { demoExperience, demoExperienceId } from "../data/demoExperience";
import { ArrowCounterclockwise } from "react-bootstrap-icons";
import Button from "../../../components/ui/buttons/Button";
import LibraryExperienceEditor from "../../library/components/LibraryExperienceEditor";

const DemoEditExperience = () => {
  const [experience, setExperience] =
    useState<LibraryExperienceRequest>(demoExperience);

  const nextId = useRef(100);

  const handleSave = async (
    request: LibraryExperienceRequest,
  ): Promise<LibraryExperienceRequest> => {
    // Simulate an API request.
    await new Promise<void>((resolve) => setTimeout(resolve, 400));

    const savedExperience: LibraryExperienceRequest = {
      ...request,
      bullets: request.bullets
        .filter((bullet) => !bullet.isDeleting)
        .map((bullet) => ({
          ...bullet,
          id: bullet.id ?? nextId.current++,
        })),
      summaries: request.summaries
        .filter((summary) => !summary.isDeleting)
        .map((summary) => ({
          ...summary,
          id: summary.id ?? nextId.current++,
        })),
    };

    setExperience(savedExperience);

    return savedExperience;
  };

  const formatDate = (date: string | null | undefined): string => {
    if (!date) return "";

    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(date));
  };

  const handleResetDemo = () => {
    setExperience(structuredClone(demoExperience));
    nextId.current = 100;
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Interactive Demo</span>

        <Button
          label="Reset Demo"
          styleType="plain"
          iconComponent={ArrowCounterclockwise}
          onClick={handleResetDemo}
        />
      </div>

      <LibraryExperienceEditor
        experienceId={demoExperienceId}
        initialValues={experience}
        onSave={handleSave}
        formatDate={formatDate}
      />

      <p className="text-xs text-gray-500 text-center">
        Feel free to edit, add, or remove content. Changes are not permanently
        saved.
      </p>
    </div>
  );
};

export default DemoEditExperience;
