import * as core from '../../core';

export const Veo31RequestResolution = {
  SevenHundredTwentyP: '720p',
  OneThousandEightyP: '1080p',
  FourK: '4K',
} as const;

export type Veo31RequestResolution =
  (typeof Veo31RequestResolution)[keyof typeof Veo31RequestResolution];

export const veo31RequestResolution: core.serialization.Schema<any, Veo31RequestResolution> =
  core.serialization.enum_(['720p', '1080p', '4K']);
