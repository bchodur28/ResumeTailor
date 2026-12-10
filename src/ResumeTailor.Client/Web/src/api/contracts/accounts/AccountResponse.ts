import type { TitleResponse } from "./TitleResponse";
import type { PersonalLinkResponse } from "./PersonalLinkResponse";
import type { CreditWalletResponse } from "./CreditWalletResponse";
import type { DateFormatValue } from "../../../models/common/DateFormat";
import type { SkillResponse } from "./SkillResponse";
import type { SkillCategoryResponse } from "./SkillCategoryResponse";
import type { AccountPlanValue } from "../../../models/account/AccountPlan";

export type AccountResponse = {
  id: number;
  email: string;
  phoneNumber: string;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;
  titles: TitleResponse[];
  personalLinks: PersonalLinkResponse[];
  summary: string | null;
  creditWallet: CreditWalletResponse;
  skills: SkillResponse[];
  skillCategories: SkillCategoryResponse[];
  plan: AccountPlanValue;
};
