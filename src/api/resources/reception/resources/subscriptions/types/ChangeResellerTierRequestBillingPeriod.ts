import * as core from '../../../../../../core';

export const ChangeResellerTierRequestBillingPeriod = {
  MonthlyPeriod: 'monthly_period',
  AnnualPeriod: 'annual_period',
} as const;

export type ChangeResellerTierRequestBillingPeriod =
  (typeof ChangeResellerTierRequestBillingPeriod)[keyof typeof ChangeResellerTierRequestBillingPeriod];

export const changeResellerTierRequestBillingPeriod: core.serialization.Schema<
  any,
  ChangeResellerTierRequestBillingPeriod
> = core.serialization.enum_(['monthly_period', 'annual_period']);
