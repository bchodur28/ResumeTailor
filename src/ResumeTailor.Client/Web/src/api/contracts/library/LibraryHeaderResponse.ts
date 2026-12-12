import type { DateFormatValue } from "@/models/common/DateFormat";
import type { PersonalLinkResponse } from "../accounts/PersonalLinkResponse";
import type { SkillCategoryResponse } from "../accounts/SkillCategoryResponse";
import type { SkillResponse } from "../accounts/SkillResponse";
import type { TitleResponse } from "../accounts/TitleResponse";

export type LibraryHeaderResponse = {
  id: number;
  email: string;
  phoneNumber: string;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;
  titles: TitleResponse[];
  personalLinks: PersonalLinkResponse[];
  skills: SkillResponse[];
  skillCategories: SkillCategoryResponse[];
  summary: string | null;
};
