import * as core from '../../core';

export const BillingPeriod = {
  MonthlyPeriod: 'monthly_period',
  ThreeMonthPeriod: '3_month_period',
  SixMonthPeriod: '6_month_period',
  AnnualPeriod: 'annual_period',
} as const;

export type BillingPeriod = (typeof BillingPeriod)[keyof typeof BillingPeriod];

export const billingPeriod: core.serialization.Schema<any, BillingPeriod> =
  core.serialization.enum_(['monthly_period', '3_month_period', '6_month_period', 'annual_period']);
