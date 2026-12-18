import * as core from '../../../../core';

export const GetSharedVoicesRequestCategory = {
  Professional: 'professional',
  Famous: 'famous',
  HighQuality: 'high_quality',
} as const;

export type GetSharedVoicesRequestCategory =
  (typeof GetSharedVoicesRequestCategory)[keyof typeof GetSharedVoicesRequestCategory];

export const getSharedVoicesRequestCategory: core.serialization.Schema<
  any,
  GetSharedVoicesRequestCategory
> = core.serialization.enum_(['professional', 'famous', 'high_quality']);
