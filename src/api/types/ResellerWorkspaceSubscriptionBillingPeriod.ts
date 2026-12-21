import * as core from '../../core';

export const ResellerWorkspaceSubscriptionBillingPeriod = {
  MonthlyPeriod: 'monthly_period',
  AnnualPeriod: 'annual_period',
} as const;

export type ResellerWorkspaceSubscriptionBillingPeriod =
  (typeof ResellerWorkspaceSubscriptionBillingPeriod)[keyof typeof ResellerWorkspaceSubscriptionBillingPeriod];

export const resellerWorkspaceSubscriptionBillingPeriod: core.serialization.Schema<
  any,
  ResellerWorkspaceSubscriptionBillingPeriod
> = core.serialization.enum_(['monthly_period', 'annual_period']);
