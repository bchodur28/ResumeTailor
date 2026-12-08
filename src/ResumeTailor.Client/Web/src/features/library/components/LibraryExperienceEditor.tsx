import { useState, useEffect } from "react";
import {
  ArrowCounterclockwise,
  Pen,
  Calendar2X,
  Briefcase,
  PlusCircle,
} from "react-bootstrap-icons";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import type { LibraryBulletRequest } from "../../../api/contracts/library/LibraryBulletRequest";
import type { LibraryExperienceRequest } from "../../../api/contracts/library/LibraryExperienceRequest";
import type { LibrarySummaryRequest } from "../../../api/contracts/library/LibrarySummaryRequest";
import Button from "../../../components/ui/buttons/Button";
import Card from "../../../components/ui/Card";
import Message from "../../../components/ui/feedback/Message";
import type { useDateFormat } from "../../../hooks/useDateFormat";
import CheckboxView from "../../../components/forms/CheckboxView";
import CollapsibleSection from "../../../components/ui/CollapsibleSection";
import ControllerView from "../../../components/forms/ControllerView";
import InputView from "../../../components/forms/InputView";
import TextAreaView from "../../../components/forms/TextAreaView";
import BulletEditor from "./BulletEditor";
import SummaryEditor from "./SummaryEditor";
import {
  ExperienceType,
  getExperienceTypeLabel,
  type ExperienceTypeValue,
} from "../../../models/resumes/ExperienceType";

const createEmptyBullet = (experienceId: number): LibraryBulletRequest => ({
  id: null,
  experienceId: experienceId,
  value: "",
  isDeleting: false,
});

const createEmptySummary = (experienceId: number): LibrarySummaryRequest => ({
  id: null,
  experienceId: experienceId,
  value: "",
  isPrimary: false,
  isDeleting: false,
});

const getValidSwitchTypes = (
  experienceType: ExperienceTypeValue,
): ExperienceTypeValue[] => {
  switch (experienceType) {
    case ExperienceType.Employment:
      return [ExperienceType.Contract, ExperienceType.Freelance];
    case ExperienceType.Freelance:
      return [ExperienceType.Employment, ExperienceType.Internship];
    case ExperienceType.Internship:
      return [ExperienceType.Employment, ExperienceType.Contract];
    case ExperienceType.Contract:
      return [ExperienceType.Employment, ExperienceType.Internship];
    case ExperienceType.PersonalProject:
      return [
        ExperienceType.AcademicProject,
        ExperienceType.OpenSourceProject,
        ExperienceType.Research,
      ];
    case ExperienceType.AcademicProject:
      return [
        ExperienceType.PersonalProject,
        ExperienceType.OpenSourceProject,
        ExperienceType.Research,
      ];
    case ExperienceType.OpenSourceProject:
    case ExperienceType.Research:
      return [
        ExperienceType.PersonalProject,
        ExperienceType.AcademicProject,
        ExperienceType.OpenSourceProject,
        ExperienceType.Research,
      ];
    default:
      return [];
  }
};

type LibraryExperienceEditorProps = {
  experienceId: number;
  initialValues: LibraryExperienceRequest;
  onSave: (
    request: LibraryExperienceRequest,
  ) => Promise<LibraryExperienceRequest>;
  formatDate: ReturnType<typeof useDateFormat>["formatDate"];
};

const LibraryExperienceEditor = ({
  experienceId,
  initialValues,
  onSave,
  formatDate,
}: LibraryExperienceEditorProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const [hideEndDate, setHideEndDate] = useState(initialValues.ended === null);

  const [successfulSave, setSuccessfulSave] = useState<boolean | null>(null);

  const methods = useForm<LibraryExperienceRequest>({
    mode: "onChange",
    defaultValues: initialValues,
  });

  const {
    control,
    register,
    setValue,
    getValues,
    watch,
    handleSubmit,
    reset,
    resetField,
    formState: { errors, isDirty, isSubmitting },
  } = methods;

  const experienceType = watch("type");

  const discouragedSummary = [
    ExperienceType.Employment,
    ExperienceType.Internship,
    ExperienceType.Contract,
  ].some((type) => type === experienceType);

  useEffect(() => {
    reset(initialValues);
    setHideEndDate(initialValues.ended === null);
  }, [initialValues, reset]);

  const handleCancelExperienceDetails = () => {
    resetField("type");
    resetField("title");
    resetField("organization");
    resetField("location");
    resetField("started");
    resetField("ended");
    resetField("link");
    resetField("techStack");
    resetField("letAiChooseBullets");
    resetField("maxBulletsToChoose");

    setHideEndDate(getValues("ended") == null);
    setIsEditing(false);
  };

  const experienceTypeOptions = [
    initialValues.type,
    ...getValidSwitchTypes(initialValues.type),
  ].map((value) => ({
    id: value,
    label: getExperienceTypeLabel(value),
  }));

  const {
    fields: summaryFields,
    append: appendSummary,
    remove: removeSummary,
  } = useFieldArray({
    control,
    name: "summaries",
  });

  const {
    fields: bulletFields,
    append: appendBullet,
    remove: removeBullet,
  } = useFieldArray({
    control,
    name: "bullets",
  });

  const bullets = watch("bullets");

  const availableBulletCount = bullets.filter(
    (bullet) => !bullet.isDeleting && bullet.value.trim().length > 0,
  ).length;

  const maxSelectableBullets = Math.min(10, availableBulletCount);

  const maxBulletOptions = Array.from(
    { length: maxSelectableBullets },
    (_, index) => ({
      id: index + 1,
      label: String(index + 1),
    }),
  );

  const maxBulletsToChoose = watch("maxBulletsToChoose");
  const letAiChooseBullets = watch("letAiChooseBullets");

  useEffect(() => {
    if (!letAiChooseBullets) return;

    const nextValue =
      maxSelectableBullets === 0
        ? null
        : Math.min(
            maxBulletsToChoose ?? maxSelectableBullets,
            maxSelectableBullets,
          );

    if (nextValue !== maxBulletsToChoose) {
      setValue("maxBulletsToChoose", nextValue, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }, [maxSelectableBullets, maxBulletsToChoose, letAiChooseBullets, setValue]);

  const flagBulletForDeletion = (index: number) => {
    const bullet = getValues(`bullets.${index}`);

    if (bullet?.id == null) {
      removeBullet(index);
      return;
    }

    setValue(`bullets.${index}.isDeleting`, true, {
      shouldDirty: true,
    });
  };

  const flagSummaryForDeletion = (index: number) => {
    const summary = getValues(`summaries.${index}`);

    if (summary?.id == null) {
      removeSummary(index);
      return;
    }

    setValue(`summaries.${index}.isDeleting`, true, {
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: LibraryExperienceRequest) => {
    setSuccessfulSave(null);

    const request: LibraryExperienceRequest = {
      ...data,
      maxBulletsToChoose: data.letAiChooseBullets
        ? data.maxBulletsToChoose
        : null,
      ended: hideEndDate ? null : data.ended,
    };

    try {
      const savedExperience = await onSave(request);

      reset(savedExperience);
      setHideEndDate(savedExperience.ended === null);
      setIsEditing(false);
      setSuccessfulSave(true);
    } catch (error) {
      console.error("Error saving library experience:", error);
      setSuccessfulSave(false);
    }
  };

  return (
    <Card className="w-full flex flex-col gap-4">
      {isDirty && (
        <Message
          type="note"
          message="You have unsaved changes. Save to apply your updates."
        />
      )}
      {successfulSave && (
        <Message
          type="success"
          message="Changes saved successfully"
          onClose={() => setSuccessfulSave(null)}
        />
      )}
      {successfulSave === false && (
        <Message
          type="error"
          message="Failed to save changes"
          onClose={() => setSuccessfulSave(null)}
        />
      )}
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <CollapsibleSection
            title="Experience Details"
            openByDefault={true}
            actions={[
              {
                label: isEditing ? "Cancel" : "Edit",
                iconComponent: isEditing ? ArrowCounterclockwise : Pen,
                onClick: () => {
                  if (isEditing) {
                    handleCancelExperienceDetails();
                  } else {
                    setIsEditing(true);
                  }
                },
                expandOnClick: true,
                hideLabelOnMobile: true,
              },
            ]}
          >
            <div
              className={`flex flex-col ${isEditing ? "gap-4" : "gap-0.5"} rounded-lg`}
            >
              <ControllerView
                name="type"
                label="Experience Type"
                options={experienceTypeOptions}
                control={control}
                isInput={isEditing}
                isRequired={true}
              />
              <InputView
                id="title"
                label="Title"
                isInput={isEditing}
                valueToDisplay={watch("title")}
                registration={register("title", {
                  required: "Title is required",
                })}
                error={errors.title?.message}
                isValid={!errors.title}
              />
              {watch("type") === ExperienceType.Employment && (
                <>
                  <InputView
                    id="organization"
                    label="Organization"
                    isInput={isEditing}
                    valueToDisplay={watch("organization")}
                    registration={register("organization", {
                      required: "Organization is required",
                    })}
                    error={errors.organization?.message}
                    isValid={!errors.organization}
                  />
                  <InputView
                    id="location"
                    label="Location"
                    isInput={isEditing}
                    valueToDisplay={watch("location")}
                    registration={register("location", {
                      required: "Location is required",
                    })}
                    error={errors.location?.message}
                    isValid={!errors.location}
                  />
                </>
              )}

              <InputView
                id="start-date"
                label="Start Date"
                isInput={isEditing}
                type="date"
                valueToDisplay={watch("started")}
                registration={register("started", {
                  required: "Start Date is required",
                })}
                error={errors.started?.message}
                isValid={!errors.started}
                dateFormatterFn={formatDate}
              />
              <div className="flex items-end gap-2 justify-stretch">
                {!hideEndDate && (
                  <InputView
                    id="end-date"
                    label="End Date"
                    isInput={isEditing}
                    type="date"
                    valueToDisplay={watch("ended") ?? "Currently Working"}
                    registration={register(
                      "ended",
                      hideEndDate
                        ? {}
                        : {
                            required: "End Date is required",
                          },
                    )}
                    error={errors.ended?.message}
                    isValid={!errors.ended}
                    dateFormatterFn={formatDate}
                  />
                )}
                {isEditing && (
                  <Button
                    label={hideEndDate ? "Add End Date" : "Currently Working"}
                    onClick={() => {
                      if (!hideEndDate) {
                        setValue("ended", null, {
                          shouldDirty: true,
                          shouldValidate: true,
                        });
                      }

                      setHideEndDate(!hideEndDate);
                    }}
                    styleType="plain"
                    iconComponent={hideEndDate ? Calendar2X : Briefcase}
                    labelSlideOut={true}
                  />
                )}
              </div>

              {watch("type") === ExperienceType.PersonalProject && (
                <>
                  <TextAreaView
                    id="tech-stack"
                    label="Tech Stack"
                    isInput={isEditing}
                    valueToDisplay={watch("techStack")}
                    registration={register("techStack")}
                    rows={4}
                  />
                  <InputView
                    id="link"
                    label="Link"
                    isInput={isEditing}
                    valueToDisplay={watch("link")}
                    registration={register("link")}
                  />
                </>
              )}
              {(watch("type") === ExperienceType.Employment ||
                watch("type") === ExperienceType.Internship ||
                watch("type") === ExperienceType.Freelance ||
                watch("type") === ExperienceType.Contract) && (
                <>
                  <CheckboxView
                    id="letAiChooseBullets"
                    label="Let AI Choose Bullets"
                    isInput={isEditing}
                    valueToDisplay={watch("letAiChooseBullets") ? "Yes" : "No"}
                    registration={register("letAiChooseBullets")}
                  />

                  {watch("letAiChooseBullets") && maxSelectableBullets > 0 && (
                    <ControllerView
                      name="maxBulletsToChoose"
                      label="Max Bullets to Choose"
                      options={maxBulletOptions}
                      control={control}
                      isInput={isEditing}
                      isRequired={true}
                    />
                  )}
                </>
              )}
            </div>
          </CollapsibleSection>

          {summaryFields.length === 0 && (
            <Button
              label="Add Summaries"
              onClick={() => {
                appendSummary(createEmptySummary(experienceId));
              }}
              styleType="plain"
              optionalWarning={
                discouragedSummary
                  ? `Summaries are generally unnecessary for ${watch("type")} experience. Bullet points are usually sufficient.`
                  : undefined
              }
              grow
            />
          )}
          {summaryFields.length > 0 && (
            <CollapsibleSection
              title="Summaries"
              optionalMessage={`(${summaryFields.length} out of 3)`}
              openByDefault={true}
              actions={
                summaryFields.length > 2
                  ? undefined
                  : [
                      {
                        label: "Add",
                        iconComponent: PlusCircle,
                        onClick: () => {
                          appendSummary(createEmptySummary(experienceId));
                        },
                        expandOnClick: true,
                      },
                    ]
              }
            >
              <div className="flex flex-col gap-4">
                {summaryFields.map((summary, index) => {
                  return (
                    <SummaryEditor
                      key={summary.id}
                      index={index}
                      onDelete={flagSummaryForDeletion}
                    />
                  );
                })}
              </div>
            </CollapsibleSection>
          )}
          {bulletFields.length > 0 && (
            <CollapsibleSection
              title="Bullets"
              optionalMessage={`(${bulletFields.length} bullets)`}
              actions={[
                {
                  label: "Add",
                  iconComponent: PlusCircle,
                  onClick: () => {
                    appendBullet(createEmptyBullet(experienceId));
                  },

                  expandOnClick: true,
                },
              ]}
              openByDefault={initialValues.bullets.length === 0}
            >
              <div className="flex flex-col gap-4">
                {bulletFields.map((bullet, index) => {
                  return (
                    <BulletEditor
                      key={bullet.id}
                      index={index}
                      onDelete={flagBulletForDeletion}
                    />
                  );
                })}
              </div>
            </CollapsibleSection>
          )}
          <div className="flex gap-2">
            {bulletFields.length === 0 && (
              <Button
                label="Add Bullets"
                onClick={() => {
                  appendBullet(createEmptyBullet(experienceId));
                }}
                styleType="plain"
                grow
              />
            )}
            {isDirty && (
              <Button
                label={isSubmitting ? "Saving..." : "Save Changes"}
                type="submit"
                disabled={isSubmitting}
                grow
              />
            )}
          </div>
        </form>
      </FormProvider>
    </Card>
  );
};

export default LibraryExperienceEditor;
