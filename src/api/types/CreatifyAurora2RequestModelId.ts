import * as core from '../../core';

export const CreatifyAurora2RequestModelId = {
  CreatifyAurora2: 'creatify-aurora-2',
} as const;

export type CreatifyAurora2RequestModelId =
  (typeof CreatifyAurora2RequestModelId)[keyof typeof CreatifyAurora2RequestModelId];

export const creatifyAurora2RequestModelId: core.serialization.Schema<
  any,
  CreatifyAurora2RequestModelId
> = core.serialization.stringLiteral('creatify-aurora-2');
