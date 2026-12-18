import * as core from '../../core';

export const BytedanceSeedance25RequestModelId = {
  BytedanceSeedanceV25: 'bytedance-seedance-v2.5',
} as const;

export type BytedanceSeedance25RequestModelId =
  (typeof BytedanceSeedance25RequestModelId)[keyof typeof BytedanceSeedance25RequestModelId];

export const bytedanceSeedance25RequestModelId: core.serialization.Schema<
  any,
  BytedanceSeedance25RequestModelId
> = core.serialization.stringLiteral('bytedance-seedance-v2.5');
