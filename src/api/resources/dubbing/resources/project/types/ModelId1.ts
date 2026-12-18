import * as core from '../../../../../../core';

export const ModelId1 = {
  DubbingV1: 'dubbing_v1',
  DubbingV2: 'dubbing_v2',
  DubbingV25: 'dubbing_v2.5',
} as const;

export type ModelId1 = (typeof ModelId1)[keyof typeof ModelId1];

export const modelId1: core.serialization.Schema<any, ModelId1> = core.serialization.enum_([
  'dubbing_v1',
  'dubbing_v2',
  'dubbing_v2.5',
]);
