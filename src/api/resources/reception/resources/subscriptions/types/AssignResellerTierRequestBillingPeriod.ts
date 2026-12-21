import * as core from '../../../../../../core';

export const AssignResellerTierRequestBillingPeriod = {
  MonthlyPeriod: 'monthly_period',
  AnnualPeriod: 'annual_period',
} as const;

export type AssignResellerTierRequestBillingPeriod =
  (typeof AssignResellerTierRequestBillingPeriod)[keyof typeof AssignResellerTierRequestBillingPeriod];

export const assignResellerTierRequestBillingPeriod: core.serialization.Schema<
  any,
  AssignResellerTierRequestBillingPeriod
> = core.serialization.enum_(['monthly_period', 'annual_period']);
