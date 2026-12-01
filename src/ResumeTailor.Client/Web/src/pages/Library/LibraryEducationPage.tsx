import { useState } from "react";
import { useLibraryEducation } from "../../hooks/useLibraryEducation";
import {
  EducationType,
  getEducationTypeLabel,
  type EducationTypeValue,
} from "../../models/education/EducationType";
import Card from "../../components/ui/Card";
import Text from "@/components/ui/typography/Text";
import DropdownButton from "../../components/ui/buttons/DropdownButton";
import Button from "../../components/ui/buttons/Button";
import Message from "../../components/ui/feedback/Message";
import DropdownActions from "../../components/ui/dropdowns/DropdownActions";
import LoadingBlock from "../../components/ui/feedback/LoadingBlock";
import LibraryEducationItem from "@/features/library/components/LibraryEducationItem";
import EmptyState from "@/components/ui/feedback/EmptyState";
import Heading from "@/components/ui/typography/Heading";

type NewEducation = {
  key: string;
  type: EducationTypeValue;
};

const LibraryEducationPage = () => {
  const [showArchived, setShowArchived] = useState(false);
  const [newEducation, setNewEducation] = useState<NewEducation[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    data: education,
    isLoading,
    isError,
    error,
    isFetching,
  } = useLibraryEducation(showArchived);

  console.log({
    education,
    isLoading,
    isError,
    error,
    isFetching,
    showArchived,
  });

  const handleAddEducation = (type: EducationTypeValue) => {
    setNewEducation((prev) => [...prev, { key: crypto.randomUUID(), type }]);
  };

  const removeNewEducation = (key: string) => {
    setNewEducation((prev) => prev.filter((item) => item.key !== key));
  };

  const handleEducationSuccess = (
    action: "archived" | "restored" | "deleted" | "saved",
  ) => {
    const messages = {
      archived: "Education archived successfully.",
      restored: "Education restored successfully.",
      deleted: "Education deleted successfully.",
      saved: "Education saved successfully.",
    };

    setSuccessMessage(messages[action]);
  };

  if (isError) return <div>Failed to load education.</div>;

  return (
    <div className="flex flex-col gap-4 items-center w-xl max-[640px]:w-full">
      <Heading variant="page">Education Library</Heading>

      <Text variant="description">
        Add and manage your educational background. This includes your degrees,
        certifications, certificates and other relevant educational
        achievements.
      </Text>

      <Card className="w-xl max-[640px]:w-full flex flex-col gap-4">
        {successMessage && (
          <Message
            type="success"
            message={successMessage}
            onClose={() => setSuccessMessage(null)}
          />
        )}
        {isLoading ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 3 }, (_, index) => (
              <LoadingBlock key={index} />
            ))}
          </div>
        ) : (
          <>
            {education?.map((item) => (
              <LibraryEducationItem
                key={item.id}
                education={item}
                archived={showArchived}
                onSuccess={handleEducationSuccess}
              />
            ))}

            {!showArchived &&
              newEducation.map((item) => (
                <LibraryEducationItem
                  key={item.key}
                  educationType={item.type}
                  onRemove={() => removeNewEducation(item.key)}
                  onCreated={() => removeNewEducation(item.key)}
                  onSuccess={handleEducationSuccess}
                />
              ))}

            {education?.length === 0 && newEducation.length === 0 && (
              <EmptyState main="No education entries." />
            )}

            <div className="flex gap-2">
              <Button
                label={showArchived ? "Show Active" : "Show Archived"}
                styleType="plain"
                onClick={() => {
                  setShowArchived(!showArchived);
                  setSuccessMessage(null);
                }}
                grow
              />
              {!showArchived && (
                <DropdownButton label="Add" closeOnClick grow>
                  <DropdownActions
                    actions={Object.values(EducationType).map((type) => ({
                      label: getEducationTypeLabel(type),
                      onClick: () => handleAddEducation(type),
                    }))}
                  />
                </DropdownButton>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default LibraryEducationPage;
