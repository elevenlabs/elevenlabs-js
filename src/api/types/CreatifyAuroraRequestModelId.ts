import * as core from '../../core';

export const CreatifyAuroraRequestModelId = {
  CreatifyAurora: 'creatify-aurora',
} as const;

export type CreatifyAuroraRequestModelId =
  (typeof CreatifyAuroraRequestModelId)[keyof typeof CreatifyAuroraRequestModelId];

export const creatifyAuroraRequestModelId: core.serialization.Schema<
  any,
  CreatifyAuroraRequestModelId
> = core.serialization.stringLiteral('creatify-aurora');
