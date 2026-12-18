import * as core from '../../../../core';

export const ListDubbingRequestDubbingModelsItem = {
  DubbingV1: 'dubbing_v1',
  DubbingV2: 'dubbing_v2',
} as const;

export type ListDubbingRequestDubbingModelsItem =
  (typeof ListDubbingRequestDubbingModelsItem)[keyof typeof ListDubbingRequestDubbingModelsItem];

export const listDubbingRequestDubbingModelsItem: core.serialization.Schema<
  any,
  ListDubbingRequestDubbingModelsItem
> = core.serialization.enum_(['dubbing_v1', 'dubbing_v2']);
