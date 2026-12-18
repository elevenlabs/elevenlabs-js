import * as core from '../../core';

export const BytedanceSeedance2RequestResolution = {
  FourHundredEightyP: '480p',
  SevenHundredTwentyP: '720p',
  OneThousandEightyP: '1080p',
  FourK: '4k',
} as const;

export type BytedanceSeedance2RequestResolution =
  (typeof BytedanceSeedance2RequestResolution)[keyof typeof BytedanceSeedance2RequestResolution];

export const bytedanceSeedance2RequestResolution: core.serialization.Schema<
  any,
  BytedanceSeedance2RequestResolution
> = core.serialization.enum_(['480p', '720p', '1080p', '4k']);
