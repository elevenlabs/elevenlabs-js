import * as core from '../../core';

export const BytedanceSeedance2MiniRequestModelId = {
  BytedanceSeedanceV2Mini: 'bytedance-seedance-v2-mini',
} as const;

export type BytedanceSeedance2MiniRequestModelId =
  (typeof BytedanceSeedance2MiniRequestModelId)[keyof typeof BytedanceSeedance2MiniRequestModelId];

export const bytedanceSeedance2MiniRequestModelId: core.serialization.Schema<
  any,
  BytedanceSeedance2MiniRequestModelId
> = core.serialization.stringLiteral('bytedance-seedance-v2-mini');
