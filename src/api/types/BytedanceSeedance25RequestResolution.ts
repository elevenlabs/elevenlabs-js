import * as core from '../../core';

export const BytedanceSeedance25RequestResolution = {
  FourHundredEightyP: '480p',
  SevenHundredTwentyP: '720p',
  OneThousandEightyP: '1080p',
  FourK: '4k',
} as const;

export type BytedanceSeedance25RequestResolution =
  (typeof BytedanceSeedance25RequestResolution)[keyof typeof BytedanceSeedance25RequestResolution];

export const bytedanceSeedance25RequestResolution: core.serialization.Schema<
  any,
  BytedanceSeedance25RequestResolution
> = core.serialization.enum_(['480p', '720p', '1080p', '4k']);
