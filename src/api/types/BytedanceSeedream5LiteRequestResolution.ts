import * as core from '../../core';

export const BytedanceSeedream5LiteRequestResolution = {
  TwoK: '2K',
  ThreeK: '3K',
} as const;

export type BytedanceSeedream5LiteRequestResolution =
  (typeof BytedanceSeedream5LiteRequestResolution)[keyof typeof BytedanceSeedream5LiteRequestResolution];

export const bytedanceSeedream5LiteRequestResolution: core.serialization.Schema<
  any,
  BytedanceSeedream5LiteRequestResolution
> = core.serialization.enum_(['2K', '3K']);
