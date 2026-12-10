import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { AccountPlan } from "../../models/account/AccountPlan";
import Message from "../../components/ui/feedback/Message";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { useAuth0 } from "@auth0/auth0-react";
import type { AccountRequest } from "../../api/contracts/accounts/AccountRequest";
import type { AccountEditForm } from "../../models/forms/AccountEditForm";
import {
  generateSkillsWithCategories,
  updateAccountAsync,
} from "../../api/accountsApi";
import { useAccount } from "../../contexts/AccountContext";
import {
  Eyeglasses,
  Lock,
  Pen,
  PlusCircle,
  Stars,
  Trash3,
} from "react-bootstrap-icons";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/buttons/Button";
import CollapsibleSection from "../../components/ui/CollapsibleSection";
import InputView from "../../components/forms/InputView";
import ControllerView from "../../components/forms/ControllerView";
import { dateFormatOptions } from "../../models/common/DateFormat";
import TextAreaView from "../../components/forms/TextAreaView";
import LoadingBlock from "../../components/ui/feedback/LoadingBlock";
import Text from "@/components/ui/typography/Text";
import Heading from "@/components/ui/typography/Heading";
import type { Option } from "@/models/forms/Option";
import InputSelectView from "@/components/forms/InputSelectView";
import type { GenerateLibrarySkillsRequest } from "@/api/contracts/accounts/GeneratedLibrarySkillsRequest";

const LibraryHeaderPage = () => {
  const { getAccessTokenSilently } = useAuth0();

  const { account, refreshAccount, isLoadingAccount } = useAccount();

  const isPremium = account?.plan === AccountPlan.Paid;

  const [isAccountUpdateSuccess, setIsAccountUpdateSuccess] = useState<
    boolean | null
  >(null);
  const [generateSkillsSuccess, setGenerateSkillsSuccess] = useState<
    boolean | null
  >(null);
  const [generateSkillsError, setGenerateSkillsError] = useState<string | null>(
    null,
  );

  const [isEditingAccount, setIsEditingAccount] = useState(false);

  const [isEditingTitles, setIsEditingTitles] = useState(false);
  const [isEditingPersonalLinks, setIsEditingPersonalLinks] = useState(false);
  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [isEditingSkillCategories, setIsEditingSkillCategories] =
    useState(false);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);

  const {
    control: accountControl,
    register: registerAccount,
    handleSubmit: handleAccountSubmit,
    setValue: setAccountValue,
    reset,
    formState: { errors, isDirty },
  } = useForm<AccountEditForm>({
    mode: "onChange",
  });

  useEffect(() => {
    if (!account) {
      return;
    }

    const primaryTitle = account.titles.find((x) => x.isPrimary);

    reset({
      email: account.email,
      phoneNumber: account.phoneNumber,
      displayName: account.displayName,
      location: account.location,
      dateFormat: account.dateFormat,
      primaryTitle: primaryTitle
        ? { titleId: primaryTitle.id, value: primaryTitle.value }
        : { value: "" },
      additionalTitles: account.titles
        .filter((x) => !x.isPrimary)
        .map((x) => ({ titleId: x.id, value: x.value })),
      personalLinks: account.personalLinks.map((x) => ({
        personalLinkId: x.id,
        displayName: x.displayName,
        url: x.url,
      })),
      skills: account.skills.map((x) => ({
        skillId: x.id,
        categoryId: x.categoryId,
        value: x.value,
      })),
      skillCategories: account.skillCategories.map((x) => ({
        skillCategoryId: x.id,
        value: x.value,
      })),
      summary: account.summary,
    });
  }, [account, reset]);

  const {
    fields: titleFields,
    append: appendTitle,
    remove: removeTitle,
  } = useFieldArray({
    control: accountControl,
    name: "additionalTitles",
  });

  const {
    fields: personalLinkFields,
    append: appendPersonalLink,
    remove: removePersonalLink,
  } = useFieldArray({
    control: accountControl,
    name: "personalLinks",
  });

  const {
    fields: skillFields,
    append: appendSkill,
    remove: removeSkill,
  } = useFieldArray({
    control: accountControl,
    name: "skills",
  });

  const {
    fields: skillCategoryFields,
    append: appendSkillCategory,
    remove: removeSkillCategory,
  } = useFieldArray({
    control: accountControl,
    name: "skillCategories",
  });

  const handleRemovePersonalLink = (index: number) => {
    removePersonalLink(index);
  };

  const handleRemoveTitle = (index: number) => {
    removeTitle(index);
  };

  const handleRemoveSkill = (index: number) => {
    removeSkill(index);
  };

  const handleRemoveSkillCategory = (index: number) => {
    const categoryId = watchAccount.skillCategories?.[index]?.skillCategoryId;

    if (categoryId != null) {
      watchAccount.skills?.forEach((skill, skillIndex) => {
        if (skill.categoryId === categoryId) {
          setAccountValue(`skills.${skillIndex}.categoryId`, null, {
            shouldDirty: true,
            shouldValidate: true,
          });
        }
      });
    }

    removeSkillCategory(index);
  };

  const updateAccountMutation = useMutation({
    mutationFn: async (request: AccountRequest) => {
      const token = await getAccessTokenSilently({
        authorizationParams: { audience: import.meta.env.VITE_AUTH0_AUDIENCE },
      });

      return await updateAccountAsync(request, token);
    },
    onError: () => {
      setIsAccountUpdateSuccess(false);
    },
    onSuccess: async () => {
      await refreshAccount();
      setIsAccountUpdateSuccess(true);
    },
  });

  const generateSkillsMutation = useMutation({
    mutationFn: async (request: GenerateLibrarySkillsRequest) => {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      await generateSkillsWithCategories(request, token);
    },

    onMutate: () => {
      setGenerateSkillsSuccess(null);
      setGenerateSkillsError(null);
    },

    onError: (error: any) => {
      setGenerateSkillsSuccess(false);
      setGenerateSkillsError(error.message);
    },

    onSuccess: async () => {
      await refreshAccount();
      setIsSkillsOpen(true);
      setGenerateSkillsSuccess(true);
    },
  });

  const isSkillGenerationDisabled =
    !isPremium ||
    generateSkillsMutation.isPending ||
    updateAccountMutation.isPending ||
    isDirty ||
    isEditingAccount ||
    isEditingTitles ||
    isEditingPersonalLinks ||
    isEditingSkills ||
    isEditingSkillCategories;

  const onSubmitAccount = (data: AccountEditForm) => {
    const request: AccountRequest = {
      email: data.email,
      phoneNumber: data.phoneNumber,
      displayName: data.displayName,
      location: data.location,
      dateFormat: data.dateFormat,
      titles: [
        {
          id: data.primaryTitle.titleId,
          value: data.primaryTitle.value,
          isPrimary: true,
        },
        ...data.additionalTitles.map((tf) => ({
          id: tf.titleId,
          value: tf.value,
          isPrimary: false,
        })),
      ],
      personalLinks: data.personalLinks.map((x) => ({
        id: x.personalLinkId,
        displayName: x.displayName,
        url: x.url,
      })),
      skills: data.skills.map((x) => ({
        id: x.skillId,
        categoryId: x.categoryId,
        value: x.value,
      })),
      skillCategories: data.skillCategories.map((x) => ({
        id: x.skillCategoryId,
        value: x.value,
      })),
      summary: data.summary,
    };
    updateAccountMutation.mutate(request);
  };

  const watchAccount = useWatch({
    control: accountControl,
  });

  const skillCategoryOptions: Option[] = [
    {
      id: "",
      label: "No category",
    },
    ...(watchAccount.skillCategories ?? []).flatMap((category) =>
      category.skillCategoryId != null
        ? [
            {
              id: category.skillCategoryId.toString(),
              label: category.value ?? "",
            },
          ]
        : [],
    ),
  ];

  const groupedSkills = skillCategoryOptions
    .filter((option) => option.id !== "")
    .map((category) => ({
      id: category.id,
      label: category.label,
      skills: (watchAccount.skills ?? []).filter(
        (skill) => skill.categoryId?.toString() === category.id,
      ),
    }))
    .filter((group) => group.skills.length > 0);

  const uncategorizedSkills = (watchAccount.skills ?? []).filter(
    (skill) => skill.categoryId == null,
  );

  if (uncategorizedSkills.length > 0) {
    groupedSkills.push({
      id: "",
      label: "Uncategorized",
      skills: uncategorizedSkills,
    });
  }

  if (!account) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 items-center w-xl max-[640px]:w-full">
      <Heading variant="page">Header Library</Heading>
      <Text variant="description">
        Add and manage your header information. This is the information that
        will be displayed at the top of your resume. AI can be used to pick
        additional titles for you, if selected on the generated page.
      </Text>
      <Card className="w-xl max-[640px]:w-full">
        {isDirty && (
          <div className="mb-2">
            <Message
              type="note"
              message="You have unsaved changes. Save to apply your updates."
            />
          </div>
        )}
        {isLoadingAccount ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 1 }, (_, index) => (
              <LoadingBlock key={index} />
            ))}
          </div>
        ) : (
          <>
            <h4 className="text-lg font-semibold primary-color-dark mb-4">
              Main Header Information
            </h4>
            <fieldset
              disabled={generateSkillsMutation.isPending}
              className="flex flex-col gap-4 min-w-0"
            >
              <form
                className="flex flex-col gap-4"
                onSubmit={handleAccountSubmit(onSubmitAccount)}
              >
                <div className={"flex flex-col gap-4"}>
                  <div
                    className={`flex flex-col ${isEditingAccount ? "gap-4" : "gap-0.5"}`}
                  >
                    <InputView
                      id="displayName"
                      label="Display Name"
                      isInput={isEditingAccount}
                      valueToDisplay={watchAccount.displayName}
                      registration={registerAccount("displayName", {
                        required: "This field is required.",
                      })}
                      error={errors.displayName?.message}
                    />
                    <InputView
                      id="phoneNumber"
                      label="Phone Number"
                      isInput={isEditingAccount}
                      valueToDisplay={watchAccount.phoneNumber}
                      registration={registerAccount("phoneNumber", {
                        required: "This field is required.",
                      })}
                      error={errors.phoneNumber?.message}
                    />
                    <InputView
                      id="email"
                      label="Email"
                      isInput={isEditingAccount}
                      valueToDisplay={watchAccount.email}
                      registration={registerAccount("email", {
                        required: "This field is required.",
                        validate: (value) =>
                          value?.toString().includes("@") ||
                          "Invalid email address",
                      })}
                      error={errors.email?.message}
                    />

                    <InputView
                      id="location"
                      label="Location"
                      isInput={isEditingAccount}
                      valueToDisplay={watchAccount.location}
                      registration={registerAccount("location", {
                        required: "This field is required.",
                      })}
                      error={errors.location?.message}
                    />
                    <ControllerView
                      name="dateFormat"
                      label="Date Format"
                      options={dateFormatOptions}
                      control={accountControl}
                      isInput={isEditingAccount}
                      isRequired={true}
                    />
                    <InputView
                      id="primaryTitle"
                      label="Primary Title"
                      isInput={isEditingAccount}
                      valueToDisplay={watchAccount.primaryTitle?.value}
                      registration={registerAccount("primaryTitle.value", {
                        required: "This field is required.",
                      })}
                      error={errors.primaryTitle?.value?.message}
                    />
                    <TextAreaView
                      id="summary"
                      label="Summary"
                      isInput={isEditingAccount}
                      valueToDisplay={watchAccount.summary}
                      registration={registerAccount("summary")}
                      error={errors.summary?.message}
                      textOnNextRow
                    />
                  </div>
                  <Button
                    styleType="plain"
                    label={
                      isEditingAccount ? "View Header Info" : "Edit Header Info"
                    }
                    onClick={() => setIsEditingAccount(!isEditingAccount)}
                    grow
                  />
                  {/* Additional Titles Section */}
                  <CollapsibleSection
                    title="Additional Titles"
                    optionalMessage={`(${titleFields.length} out of 4)`}
                    openByDefault={true}
                    actions={[
                      ...(titleFields.length <= 3
                        ? [
                            {
                              label: "Add",
                              iconComponent: PlusCircle,
                              onClick: () => {
                                if (!isEditingTitles) {
                                  setIsEditingTitles(true);
                                }
                                appendTitle({ titleId: null, value: "" });
                              },
                              expandOnClick: true,
                            },
                          ]
                        : []),
                      {
                        label: isEditingTitles ? "View" : "Edit",
                        iconComponent: isEditingTitles ? Eyeglasses : Pen,
                        onClick: () => setIsEditingTitles(!isEditingTitles),
                        expandOnClick: true,
                        hideLabelOnMobile: true,
                      },
                    ]}
                    hasContent={titleFields.length > 0}
                  >
                    <div className="flex flex-col gap-2">
                      {titleFields.map((title, index) => (
                        <div key={title.id} className="flex gap-2">
                          <InputView
                            id={`additionalTitles.${index}.value`}
                            label={`Title ${index + 1}`}
                            isInput={isEditingTitles}
                            valueToDisplay={
                              watchAccount.additionalTitles?.[index]?.value
                            }
                            registration={registerAccount(
                              `additionalTitles.${index}.value`,
                              {
                                required: "This field is required.",
                              },
                            )}
                            error={
                              errors.additionalTitles?.[index]?.value?.message
                            }
                          />
                          {isEditingTitles && (
                            <div className="flex items-end">
                              <Button
                                label="Remove"
                                iconComponent={Trash3}
                                styleType="danger"
                                onClick={() => handleRemoveTitle(index)}
                                labelSlideOut={true}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CollapsibleSection>
                  {/* Personal Websites Section */}
                  <CollapsibleSection
                    title="Links"
                    optionalMessage={`(${personalLinkFields.length} out of 4)`}
                    openByDefault={true}
                    actions={[
                      ...(personalLinkFields.length <= 3
                        ? [
                            {
                              label: "Add",
                              iconComponent: PlusCircle,
                              onClick: () => {
                                if (!isEditingPersonalLinks) {
                                  setIsEditingPersonalLinks(true);
                                }
                                appendPersonalLink({
                                  displayName: "",
                                  url: "",
                                });
                              },
                              expandOnClick: true,
                            },
                          ]
                        : []),
                      {
                        label: isEditingPersonalLinks ? "View" : "Edit",
                        iconComponent: isEditingPersonalLinks
                          ? Eyeglasses
                          : Pen,
                        onClick: () =>
                          setIsEditingPersonalLinks(!isEditingPersonalLinks),
                        expandOnClick: true,
                        hideLabelOnMobile: true,
                      },
                    ]}
                  >
                    <div className="flex flex-col gap-2 mt-2">
                      {personalLinkFields.map((link, index) => (
                        <div key={link.id} className="flex flex-col gap-2">
                          <div className="flex flex-col gap-2 primary-border p-4 rounded-lg">
                            <InputView
                              id={`personalLinks.${index}.displayName`}
                              label="Name"
                              isInput={isEditingPersonalLinks}
                              valueToDisplay={
                                watchAccount.personalLinks?.[index]?.displayName
                              }
                              registration={registerAccount(
                                `personalLinks.${index}.displayName`,
                                {
                                  required: "Website cannot be blank.",
                                },
                              )}
                              error={
                                errors.personalLinks?.[index]?.displayName
                                  ?.message
                              }
                            />
                            <InputView
                              id={`personalLinks.${index}.url`}
                              label="URL"
                              isInput={isEditingPersonalLinks}
                              valueToDisplay={
                                watchAccount.personalLinks?.[index]?.url
                              }
                              registration={registerAccount(
                                `personalLinks.${index}.url`,
                                {
                                  required: "Website URL cannot be blank.",
                                },
                              )}
                              error={
                                errors.personalLinks?.[index]?.url?.message
                              }
                            />
                            {isEditingPersonalLinks && (
                              <div className="flex justify-end">
                                <Button
                                  label="Remove"
                                  iconComponent={Trash3}
                                  styleType="edit"
                                  onClick={() =>
                                    handleRemovePersonalLink(index)
                                  }
                                  labelSlideOut={true}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CollapsibleSection>
                  <div className="flex flex-col primary-border rounded-lg px-4 py-2">
                    <div className="flex justify-between items-center gap-2">
                      <Heading
                        variant="card"
                        className="primary-color-dark flex items-center gap-2"
                      >
                        <Stars />
                        AI Skill Generation
                      </Heading>

                      <Text
                        variant="caption"
                        className="px-2 py-0.5 bg-gray-100 rounded-full font-medium text-slate-700"
                      >
                        Premium
                      </Text>
                    </div>

                    <Text
                      variant="description"
                      className="text-sm md:text-sm leading-normal mb-2"
                    >
                      Discover meaningful skills from your library and
                      automatically organize them into categories. Your existing
                      skills and categories will be preserved.
                    </Text>

                    <Button
                      label={
                        !isPremium
                          ? "Available with Premium"
                          : generateSkillsMutation.isPending
                            ? "Generating..."
                            : "Generate Skills"
                      }
                      iconComponent={isPremium ? Stars : Lock}
                      onClick={() =>
                        generateSkillsMutation.mutate({
                          requestId: crypto.randomUUID(),
                        })
                      }
                      labelSlideOut={false}
                      disabled={isSkillGenerationDisabled}
                      grow
                    />
                  </div>

                  <CollapsibleSection
                    title="Skills"
                    optionalMessage={`(${skillFields.length} out of 100)`}
                    actions={[
                      ...(skillFields.length < 100
                        ? [
                            {
                              label: "Add",
                              iconComponent: PlusCircle,
                              onClick: () => {
                                if (!isEditingSkills) {
                                  setIsEditingSkills(true);
                                }

                                appendSkill({
                                  skillId: null,
                                  categoryId: null,
                                  value: "",
                                });
                              },
                              expandOnClick: true,
                            },
                          ]
                        : []),
                      {
                        label: isEditingSkills ? "View" : "Edit",
                        iconComponent: isEditingSkills ? Eyeglasses : Pen,
                        onClick: () => setIsEditingSkills(!isEditingSkills),
                        expandOnClick: true,
                        hideLabelOnMobile: true,
                      },
                    ]}
                    isOpen={isSkillsOpen}
                    onOpenChange={setIsSkillsOpen}
                    hasContent={skillFields.length > 0}
                  >
                    {!isEditingSkills && (
                      <div className="flex flex-col gap-3">
                        {groupedSkills.map((group) => (
                          <div key={group.id} className="flex flex-col gap-1">
                            <Text variant="description" className="font-medium">
                              {group.label}
                            </Text>

                            <div className="flex flex-wrap gap-1">
                              {group.skills.map((skill, index) => (
                                <span
                                  key={skill.skillId ?? `new-${index}`}
                                  className="bg-slate-100 rounded-md px-2 py-1 text-sm font-medium"
                                >
                                  {skill.value}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {isEditingSkills && (
                      <div className="flex flex-col gap-2">
                        {skillFields.map((skill, index) => (
                          <div key={skill.id} className="flex gap-2">
                            <div className="flex-1 min-w-0">
                              <InputSelectView
                                id={`skills.${index}`}
                                inputLabel={`Skill ${index + 1}`}
                                selectLabel="Category"
                                isInput={isEditingSkills}
                                inputValue={
                                  watchAccount.skills?.[index]?.value ?? ""
                                }
                                selectValue={skillCategoryOptions.find(
                                  (option) =>
                                    option.id !== "" &&
                                    option.id ===
                                      watchAccount.skills?.[
                                        index
                                      ]?.categoryId?.toString(),
                                )}
                                options={skillCategoryOptions}
                                registration={registerAccount(
                                  `skills.${index}.value`,
                                  {
                                    required: "This field is required.",
                                  },
                                )}
                                onSelectChange={(option) =>
                                  setAccountValue(
                                    `skills.${index}.categoryId`,
                                    option?.id ? Number(option.id) : null,
                                    {
                                      shouldDirty: true,
                                      shouldValidate: true,
                                    },
                                  )
                                }
                                inputError={
                                  errors.skills?.[index]?.value?.message
                                }
                                selectError={
                                  errors.skills?.[index]?.categoryId?.message
                                }
                                inputPlaceholder="Enter a skill"
                                selectPlaceholder="No category"
                                selectOptionalText="Optional"
                              />
                            </div>

                            <div className="flex items-end">
                              <Button
                                label="Remove"
                                iconComponent={Trash3}
                                styleType="danger"
                                onClick={() => handleRemoveSkill(index)}
                                labelSlideOut
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CollapsibleSection>
                  <CollapsibleSection
                    title="Skill Categories"
                    optionalMessage={`(${skillCategoryFields.length} out of 20)`}
                    actions={[
                      ...(skillCategoryFields.length <= 20
                        ? [
                            {
                              label: "Add",
                              iconComponent: PlusCircle,
                              onClick: () => {
                                if (!isEditingSkillCategories) {
                                  setIsEditingSkillCategories(true);
                                }
                                appendSkillCategory({
                                  skillCategoryId: null,
                                  value: "",
                                });
                              },
                              expandOnClick: true,
                            },
                          ]
                        : []),
                      {
                        label: isEditingSkillCategories ? "View" : "Edit",
                        iconComponent: isEditingSkillCategories
                          ? Eyeglasses
                          : Pen,
                        onClick: () =>
                          setIsEditingSkillCategories(
                            !isEditingSkillCategories,
                          ),
                        expandOnClick: true,
                        hideLabelOnMobile: true,
                      },
                    ]}
                  >
                    <div className="flex flex-col gap-2">
                      {skillCategoryFields.map((skill, index) => (
                        <div key={skill.id} className="flex gap-2">
                          <InputView
                            id={`skillCategories.${index}.value`}
                            label={`Skill Category ${index + 1}`}
                            isInput={isEditingSkillCategories}
                            valueToDisplay={
                              watchAccount.skillCategories?.[index]?.value
                            }
                            registration={registerAccount(
                              `skillCategories.${index}.value`,
                              {
                                required: "This field is required.",
                              },
                            )}
                            error={
                              errors.skillCategories?.[index]?.value?.message
                            }
                          />
                          {isEditingSkillCategories && (
                            <div className="flex items-end">
                              <Button
                                label="Remove"
                                iconComponent={Trash3}
                                styleType="danger"
                                onClick={() => handleRemoveSkillCategory(index)}
                                labelSlideOut={true}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CollapsibleSection>
                </div>
                {isDirty && (
                  <Button
                    type="submit"
                    label={
                      updateAccountMutation.isPending
                        ? "Saving..."
                        : "Save Changes"
                    }
                    grow
                  />
                )}
                {isAccountUpdateSuccess === true && (
                  <Message
                    type="success"
                    message="Account profile updated successfully."
                    onClose={() => setIsAccountUpdateSuccess(null)}
                  />
                )}
                {isAccountUpdateSuccess === false && (
                  <Message
                    type="error"
                    message="Failed to update account profile."
                    onClose={() => setIsAccountUpdateSuccess(null)}
                  />
                )}
                {generateSkillsSuccess === true && (
                  <Message
                    type="success"
                    message="Skills and categories successfully generated."
                    onClose={() => setGenerateSkillsSuccess(null)}
                  />
                )}
                {generateSkillsSuccess === false && (
                  <Message
                    type="error"
                    message={
                      generateSkillsError ??
                      "Failed to generate skills and categories."
                    }
                    onClose={() => {
                      setGenerateSkillsSuccess(null);
                      setGenerateSkillsError(null);
                    }}
                  />
                )}
              </form>
            </fieldset>
          </>
        )}
      </Card>
    </div>
  );
};

export default LibraryHeaderPage;
