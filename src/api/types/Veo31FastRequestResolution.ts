import * as core from '../../core';

export const Veo31FastRequestResolution = {
  SevenHundredTwentyP: '720p',
  OneThousandEightyP: '1080p',
  FourK: '4K',
} as const;

export type Veo31FastRequestResolution =
  (typeof Veo31FastRequestResolution)[keyof typeof Veo31FastRequestResolution];

export const veo31FastRequestResolution: core.serialization.Schema<
  any,
  Veo31FastRequestResolution
> = core.serialization.enum_(['720p', '1080p', '4K']);
