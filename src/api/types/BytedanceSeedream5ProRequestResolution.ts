import * as core from '../../core';

export const BytedanceSeedream5ProRequestResolution = {
  OneK: '1K',
  TwoK: '2K',
} as const;

export type BytedanceSeedream5ProRequestResolution =
  (typeof BytedanceSeedream5ProRequestResolution)[keyof typeof BytedanceSeedream5ProRequestResolution];

export const bytedanceSeedream5ProRequestResolution: core.serialization.Schema<
  any,
  BytedanceSeedream5ProRequestResolution
> = core.serialization.enum_(['1K', '2K']);
