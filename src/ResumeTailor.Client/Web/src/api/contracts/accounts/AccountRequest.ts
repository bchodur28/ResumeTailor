import type { PersonalLinkRequest } from "./PersonalLinkRequest";
import type { TitleRequest } from "./TitleRequest";
import type { DateFormatValue } from "../../../models/common/DateFormat";
import type { SkillRequest } from "./SkillRequest";
import type { SkillCategoryRequest } from "./SkillCategoryRequest";

export type AccountRequest = {
  email: string;
  phoneNumber: string | null;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;
  personalLinks: PersonalLinkRequest[];
  titles: TitleRequest[];
  summary: string | null;
  skills: SkillRequest[];
  skillCategories: SkillCategoryRequest[];
};
