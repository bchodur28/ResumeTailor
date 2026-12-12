import type { DateFormatValue } from "@/models/common/DateFormat";
import type { PersonalLinkRequest } from "../accounts/PersonalLinkRequest";
import type { SkillCategoryRequest } from "../accounts/SkillCategoryRequest";
import type { SkillRequest } from "../accounts/SkillRequest";
import type { TitleRequest } from "../accounts/TitleRequest";

export type LibraryHeaderRequest = {
  email: string;
  phoneNumber: string | null;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;
  personalLinks: PersonalLinkRequest[];
  titles: TitleRequest[];
  skills: SkillRequest[];
  skillCategories: SkillCategoryRequest[];
  summary: string | null;
};
