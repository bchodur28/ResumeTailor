import type { ResolvedResume } from "@/models/resumes/ResolvedResume";
import type { SkillCategoryResponse } from "@/api/contracts/accounts/SkillCategoryResponse";
import Section from "../parts/Section";
import EditableInnerSection from "../parts/EditableInnerSection";
import { EyeSlash, Tag, Tags } from "react-bootstrap-icons";
import { useResumeSkillsActions } from "@/features/resume-editor/hooks/actions/useResumeSkillsActions";

type ResumeSkillsSectionProps = {
  skills: ResolvedResume["skills"];
  skillCategories: SkillCategoryResponse[];
  hideSkills: ResolvedResume["appearance"]["hideSkills"];
  useSkillCategories: ResolvedResume["appearance"]["useSkillCategories"];
};

const ResumeSkillsSection = ({
  skills,
  skillCategories,
  hideSkills,
  useSkillCategories,
}: ResumeSkillsSectionProps) => {
  const { hideSkillsSection, toggleSkillCategories } = useResumeSkillsActions();

  if (!skills.length || hideSkills) return null;

  const groupedSkills = skillCategories
    .map((category) => ({
      id: category.id,
      label: category.value,
      skills: skills.filter((skill) => skill.categoryId === category.id),
    }))
    .filter((group) => group.skills.length > 0);

  const uncategorizedSkills = skills.filter(
    (skill) =>
      !skillCategories.some((category) => category.id === skill.categoryId),
  );

  const hasCategories = groupedSkills.length > 0;

  return (
    <Section title="SKILLS" topPtSpacing={8}>
      <EditableInnerSection
        editorId="skills"
        topPtSpacing={4}
        actions={[
          {
            label: "Hide Skills",
            icon: () => <EyeSlash size={20} />,
            onClick: hideSkillsSection,
            releaseLockOnClick: true,
          },
          ...(hasCategories
            ? [
                {
                  label: useSkillCategories
                    ? "Remove Categories"
                    : "Use Categories",
                  icon: () =>
                    useSkillCategories ? <Tag size={20} /> : <Tags size={20} />,
                  onClick: toggleSkillCategories,
                  releaseLockOnClick: true,
                },
              ]
            : []),
        ]}
      >
        {useSkillCategories && hasCategories ? (
          <>
            {groupedSkills.map((group) => (
              <p key={group.id}>
                <strong>{group.label}: </strong>
                {group.skills.map((skill) => skill.value).join(", ")}
              </p>
            ))}

            {uncategorizedSkills.length > 0 && (
              <p>
                {uncategorizedSkills.map((skill) => skill.value).join(", ")}
              </p>
            )}
          </>
        ) : (
          <p>{skills.map((skill) => skill.value).join(", ")}</p>
        )}
      </EditableInnerSection>
    </Section>
  );
};

export default ResumeSkillsSection;
