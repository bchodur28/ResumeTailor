import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { useState } from "react";

import Card from "../../components/ui/Card";
import Input from "../../components/forms/Input";
import Select from "../../components/forms/Select";
import TextArea from "../../components/forms/TextArea";
import Button from "../../components/ui/buttons/Button";
import Message from "../../components/ui/feedback/Message";

import {
  ExperienceType,
  getExperienceTypeLabel,
  type ExperienceTypeValue,
} from "../../models/resumes/ExperienceType";

import type { LibraryExperienceRequest } from "../../api/contracts/library/LibraryExperienceRequest";
import { createLibraryExperience } from "../../api/experienceApi";
import Checkbox from "../../components/forms/Checkbox";
import type { LibrarySummaryRequest } from "../../api/contracts/library/LibrarySummaryRequest";
import CollapsibleSection from "../../components/ui/CollapsibleSection";
import SummaryEditor from "../../features/library/components/SummaryEditor";
import { PlusCircle } from "react-bootstrap-icons";
import Text from "@/components/ui/typography/Text";
import Heading from "@/components/ui/typography/Heading";

const experienceTypeOptions = Object.values(ExperienceType).map((type) => ({
  id: type,
  label: getExperienceTypeLabel(type),
}));

const defaultValues: LibraryExperienceRequest = {
  type: ExperienceType.Employment,
  title: "",
  organization: null,
  location: null,
  started: "",
  ended: null,
  link: null,
  techStack: null,
  letAiChooseBullets: true,
  maxBulletsToChoose: 3,
  letAiChooseSummary: false,
  summaries: [],
  bullets: [],
};

const createEmptySummary = (isPrimary = false): LibrarySummaryRequest => ({
  id: null,
  experienceId: 0,
  value: "",
  isPrimary,
  isDeleting: false,
});

const LibraryExperienceCreatePage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const [hasEndDate, setHasEndDate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const methods = useForm<LibraryExperienceRequest>({
    mode: "onChange",
    defaultValues,
  });

  const {
    control,
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    formState: { errors, isValid },
  } = methods;

  const {
    fields: summaryFields,
    append: appendSummary,
    remove: removeSummary,
  } = useFieldArray({
    control,
    name: "summaries",
  });

  const handleAddSummary = () => {
    if (summaryFields.length >= 3) return;

    appendSummary(createEmptySummary(summaryFields.length === 0));
  };

  const handleRemoveSummary = (index: number) => {
    const wasPrimary = getValues(`summaries.${index}.isPrimary`);

    removeSummary(index);

    if (wasPrimary && getValues("summaries").length > 0) {
      setValue("summaries.0.isPrimary", true, {
        shouldDirty: true,
      });
    }
  };

  const experienceType = watch("type");
  const letAiChooseBullets = watch("letAiChooseBullets");

  const isWorkExperience = (
    [
      ExperienceType.Employment,
      ExperienceType.Internship,
      ExperienceType.Contract,
      ExperienceType.Freelance,
    ] as ExperienceTypeValue[]
  ).includes(experienceType);

  const isProject = (
    [
      ExperienceType.PersonalProject,
      ExperienceType.AcademicProject,
      ExperienceType.OpenSourceProject,
      ExperienceType.Research,
    ] as ExperienceTypeValue[]
  ).includes(experienceType);

  const createMutation = useMutation({
    mutationFn: async (request: LibraryExperienceRequest) => {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      return createLibraryExperience(request, token);
    },

    onSuccess: async (createdExperienceId) => {
      await queryClient.invalidateQueries({
        queryKey: ["library-experiences-list-items"],
      });

      navigate(`/app/library/experience/${createdExperienceId}/edit`);
    },

    onError: (error) => {
      console.error("Failed to create experience:", error);
      setErrorMessage("Failed to create experience.");
    },
  });

  const onSubmit = (data: LibraryExperienceRequest) => {
    setErrorMessage(null);

    const request: LibraryExperienceRequest = {
      ...data,
      organization: data.organization?.trim() || null,
      location: data.location?.trim() || null,
      link: data.link?.trim() || null,
      techStack: data.techStack?.trim() || null,
      ended: hasEndDate ? data.ended || null : null,

      letAiChooseBullets: isWorkExperience && data.letAiChooseBullets,

      maxBulletsToChoose:
        isWorkExperience && data.letAiChooseBullets
          ? data.maxBulletsToChoose
          : null,

      letAiChooseSummary: isProject && data.letAiChooseSummary,

      summaries: isProject
        ? data.summaries.map((summary) => ({
            ...summary,
            value: summary.value.trim(),
          }))
        : [],

      bullets: [],
    };

    createMutation.mutate(request);
  };

  return (
    <div className="flex flex-col gap-4 items-center w-xl max-[640px]:w-full">
      <Heading variant="page">Create Experience</Heading>

      <Text variant="description">
        Add an experience to your library. After creating it, you can add
        bullets and summaries.
      </Text>

      <Card className="w-xl max-[640px]:w-full">
        {errorMessage && (
          <Message
            type="error"
            message={errorMessage}
            onClose={() => setErrorMessage(null)}
          />
        )}
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <Controller
              name="type"
              control={control}
              rules={{ required: "Experience type is required." }}
              render={({ field, fieldState }) => (
                <Select
                  id="experienceType"
                  label="Experience Type*"
                  options={experienceTypeOptions}
                  value={experienceTypeOptions.find(
                    (option) => option.id === field.value,
                  )}
                  onChange={(option) => field.onChange(option?.id)}
                  onBlur={field.onBlur}
                  isRequired={true}
                  error={fieldState.error?.message}
                />
              )}
            />

            <Input
              id="title"
              label="Title*"
              placeholder="Software Engineer"
              registration={register("title", {
                required: "Title is required.",
              })}
              error={errors.title?.message}
            />

            {isWorkExperience && (
              <>
                <Input
                  id="organization"
                  label="Organization*"
                  registration={register("organization", {
                    required: "Organization is required.",
                  })}
                  error={errors.organization?.message}
                />

                <Input
                  id="location"
                  label="Location*"
                  registration={register("location", {
                    required: "Location is required.",
                  })}
                  error={errors.location?.message}
                />
              </>
            )}

            <Input
              id="started"
              label="Start Date*"
              type="date"
              registration={register("started", {
                required: "Start date is required.",
              })}
              error={errors.started?.message}
            />

            {hasEndDate && (
              <Input
                id="ended"
                label="End Date*"
                type="date"
                registration={register("ended", {
                  required: hasEndDate ? "End date is required." : false,
                })}
                error={errors.ended?.message}
              />
            )}

            <Checkbox
              id="currentlyWorking"
              label="Currently working / ongoing"
              checked={!hasEndDate}
              onClick={(event) => setHasEndDate(!event.target.checked)}
            />

            {isProject && (
              <>
                <Checkbox
                  id="letAiChooseSummary"
                  label="Let AI choose summary"
                  registration={register("letAiChooseSummary")}
                />

                {summaryFields.length === 0 ? (
                  <Button
                    label="Add Summaries"
                    onClick={handleAddSummary}
                    styleType="plain"
                    grow
                  />
                ) : (
                  <CollapsibleSection
                    title="Summaries"
                    optionalMessage={`(${summaryFields.length} out of 3)`}
                    openByDefault={true}
                    actions={
                      summaryFields.length >= 3
                        ? undefined
                        : [
                            {
                              label: "Add",
                              iconComponent: PlusCircle,
                              onClick: handleAddSummary,
                              expandOnClick: true,
                            },
                          ]
                    }
                  >
                    <div className="flex flex-col gap-4">
                      {summaryFields.map((summary, index) => (
                        <SummaryEditor
                          key={summary.id}
                          index={index}
                          onDelete={handleRemoveSummary}
                        />
                      ))}
                    </div>
                  </CollapsibleSection>
                )}
                <TextArea
                  id="techStack"
                  label="Tech Stack"
                  registration={register("techStack")}
                  rows={3}
                />

                <Input
                  id="link"
                  label="Project Link"
                  registration={register("link")}
                />
              </>
            )}

            {isWorkExperience && (
              <>
                <Checkbox
                  id="letAiChooseBullets"
                  label="Let AI choose bullets"
                  registration={register("letAiChooseBullets")}
                />

                {letAiChooseBullets && (
                  <Input
                    id="maxBulletsToChoose"
                    label="Max Bullets to Choose*"
                    type="number"
                    registration={register("maxBulletsToChoose", {
                      valueAsNumber: true,
                      required: "This field is required.",
                      min: {
                        value: 1,
                        message: "Must be greater than 0.",
                      },
                    })}
                    error={errors.maxBulletsToChoose?.message}
                  />
                )}
              </>
            )}

            <div className="flex gap-2">
              <Button
                label="Cancel"
                styleType="plain"
                onClick={() => navigate("/app/library/experience")}
                grow
              />

              <Button
                label={
                  createMutation.isPending ? "Creating..." : "Create Experience"
                }
                type="submit"
                disabled={!isValid || createMutation.isPending}
                grow
              />
            </div>
          </form>
        </FormProvider>
      </Card>
    </div>
  );
};

export default LibraryExperienceCreatePage;
