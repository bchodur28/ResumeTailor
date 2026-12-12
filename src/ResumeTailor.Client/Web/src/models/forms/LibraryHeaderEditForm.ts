import type { TitleForm } from "./TitleForm";
import type { PersonalLinkForm } from "./PersonalLinkForm";
import type { DateFormatValue } from "../common/DateFormat";
import type { SkillForm } from "./SkillForm";
import type { SkillCategoryForm } from "./SkillCategoryForm";

export type LibraryHeaderEditForm = {
  email: string;
  phoneNumber: string;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;

  primaryTitle: TitleForm;
  additionalTitles: TitleForm[];

  personalLinks: PersonalLinkForm[];
  summary: string | null;
  skills: SkillForm[];
  skillCategories: SkillCategoryForm[];
};
