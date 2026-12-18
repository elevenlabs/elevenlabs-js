import * as core from '../../core';

export const BytedanceSeedance2FastRequestResolution = {
  FourHundredEightyP: '480p',
  SevenHundredTwentyP: '720p',
} as const;

export type BytedanceSeedance2FastRequestResolution =
  (typeof BytedanceSeedance2FastRequestResolution)[keyof typeof BytedanceSeedance2FastRequestResolution];

export const bytedanceSeedance2FastRequestResolution: core.serialization.Schema<
  any,
  BytedanceSeedance2FastRequestResolution
> = core.serialization.enum_(['480p', '720p']);
