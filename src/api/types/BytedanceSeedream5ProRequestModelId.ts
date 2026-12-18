import * as core from '../../core';

export const BytedanceSeedream5ProRequestModelId = {
  BytedanceSeedream5Pro: 'bytedance-seedream-5-pro',
} as const;

export type BytedanceSeedream5ProRequestModelId =
  (typeof BytedanceSeedream5ProRequestModelId)[keyof typeof BytedanceSeedream5ProRequestModelId];

export const bytedanceSeedream5ProRequestModelId: core.serialization.Schema<
  any,
  BytedanceSeedream5ProRequestModelId
> = core.serialization.stringLiteral('bytedance-seedream-5-pro');
