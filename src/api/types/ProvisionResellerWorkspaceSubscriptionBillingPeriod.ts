import * as core from '../../core';

export const ProvisionResellerWorkspaceSubscriptionBillingPeriod = {
  MonthlyPeriod: 'monthly_period',
  AnnualPeriod: 'annual_period',
} as const;

export type ProvisionResellerWorkspaceSubscriptionBillingPeriod =
  (typeof ProvisionResellerWorkspaceSubscriptionBillingPeriod)[keyof typeof ProvisionResellerWorkspaceSubscriptionBillingPeriod];

export const provisionResellerWorkspaceSubscriptionBillingPeriod: core.serialization.Schema<
  any,
  ProvisionResellerWorkspaceSubscriptionBillingPeriod
> = core.serialization.enum_(['monthly_period', 'annual_period']);
