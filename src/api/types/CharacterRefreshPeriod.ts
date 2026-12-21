import * as core from '../../core';

export const CharacterRefreshPeriod = {
  MonthlyPeriod: 'monthly_period',
  ThreeMonthPeriod: '3_month_period',
  SixMonthPeriod: '6_month_period',
  AnnualPeriod: 'annual_period',
} as const;

export type CharacterRefreshPeriod =
  (typeof CharacterRefreshPeriod)[keyof typeof CharacterRefreshPeriod];

export const characterRefreshPeriod: core.serialization.Schema<any, CharacterRefreshPeriod> =
  core.serialization.enum_(['monthly_period', '3_month_period', '6_month_period', 'annual_period']);
