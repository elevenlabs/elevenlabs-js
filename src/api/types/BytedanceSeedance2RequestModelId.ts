import * as core from '../../core';

export const BytedanceSeedance2RequestModelId = {
  BytedanceSeedanceV2: 'bytedance-seedance-v2',
} as const;

export type BytedanceSeedance2RequestModelId =
  (typeof BytedanceSeedance2RequestModelId)[keyof typeof BytedanceSeedance2RequestModelId];

export const bytedanceSeedance2RequestModelId: core.serialization.Schema<
  any,
  BytedanceSeedance2RequestModelId
> = core.serialization.stringLiteral('bytedance-seedance-v2');
