import * as core from '../../core';

export const BytedanceSeedance2FastRequestModelId = {
  BytedanceSeedanceV2Fast: 'bytedance-seedance-v2-fast',
} as const;

export type BytedanceSeedance2FastRequestModelId =
  (typeof BytedanceSeedance2FastRequestModelId)[keyof typeof BytedanceSeedance2FastRequestModelId];

export const bytedanceSeedance2FastRequestModelId: core.serialization.Schema<
  any,
  BytedanceSeedance2FastRequestModelId
> = core.serialization.stringLiteral('bytedance-seedance-v2-fast');
