import * as core from '../../core';

export const BytedanceSeedream5LiteRequestModelId = {
  BytedanceSeedream5Lite: 'bytedance-seedream-5-lite',
} as const;

export type BytedanceSeedream5LiteRequestModelId =
  (typeof BytedanceSeedream5LiteRequestModelId)[keyof typeof BytedanceSeedream5LiteRequestModelId];

export const bytedanceSeedream5LiteRequestModelId: core.serialization.Schema<
  any,
  BytedanceSeedream5LiteRequestModelId
> = core.serialization.stringLiteral('bytedance-seedream-5-lite');
