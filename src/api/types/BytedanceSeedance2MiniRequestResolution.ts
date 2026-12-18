import * as core from '../../core';

export const BytedanceSeedance2MiniRequestResolution = {
  FourHundredEightyP: '480p',
  SevenHundredTwentyP: '720p',
} as const;

export type BytedanceSeedance2MiniRequestResolution =
  (typeof BytedanceSeedance2MiniRequestResolution)[keyof typeof BytedanceSeedance2MiniRequestResolution];

export const bytedanceSeedance2MiniRequestResolution: core.serialization.Schema<
  any,
  BytedanceSeedance2MiniRequestResolution
> = core.serialization.enum_(['480p', '720p']);
