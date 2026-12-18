import * as core from '../../../../core';

export const FindSimilarVoicesVoicesRequestCategory = {
  Professional: 'professional',
  Famous: 'famous',
  HighQuality: 'high_quality',
} as const;

export type FindSimilarVoicesVoicesRequestCategory =
  (typeof FindSimilarVoicesVoicesRequestCategory)[keyof typeof FindSimilarVoicesVoicesRequestCategory];

export const findSimilarVoicesVoicesRequestCategory: core.serialization.Schema<
  any,
  FindSimilarVoicesVoicesRequestCategory
> = core.serialization.enum_(['professional', 'famous', 'high_quality']);
