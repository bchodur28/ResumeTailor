export const AccountPlan = {
  Free: "free",
  Paid: "paid",
} as const;

export type AccountPlanValue = (typeof AccountPlan)[keyof typeof AccountPlan];
