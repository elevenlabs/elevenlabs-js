import * as core from '../../core';

export const CreatifyAuroraRequestResolution = {
  FourHundredEightyP: '480p',
  SevenHundredTwentyP: '720p',
} as const;

export type CreatifyAuroraRequestResolution =
  (typeof CreatifyAuroraRequestResolution)[keyof typeof CreatifyAuroraRequestResolution];

export const creatifyAuroraRequestResolution: core.serialization.Schema<
  any,
  CreatifyAuroraRequestResolution
> = core.serialization.enum_(['480p', '720p']);
