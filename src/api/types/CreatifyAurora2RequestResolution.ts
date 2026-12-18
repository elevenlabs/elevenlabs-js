import * as core from '../../core';

export const CreatifyAurora2RequestResolution = {
  FourHundredEightyP: '480p',
  SevenHundredTwentyP: '720p',
  OneThousandEightyP: '1080p',
  TwoK: '2K',
} as const;

export type CreatifyAurora2RequestResolution =
  (typeof CreatifyAurora2RequestResolution)[keyof typeof CreatifyAurora2RequestResolution];

export const creatifyAurora2RequestResolution: core.serialization.Schema<
  any,
  CreatifyAurora2RequestResolution
> = core.serialization.enum_(['480p', '720p', '1080p', '2K']);
