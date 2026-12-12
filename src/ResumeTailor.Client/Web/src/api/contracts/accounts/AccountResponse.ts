import type { CreditWalletResponse } from "./CreditWalletResponse";
import type { AccountPlanValue } from "../../../models/account/AccountPlan";

export type AccountResponse = {
  id: number;
  creditWallet: CreditWalletResponse;
  plan: AccountPlanValue;
};
