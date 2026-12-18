import * as core from '../../../../core';

export const dubbingLiveInputNumChannels: core.serialization.Schema<
  any,
  DubbingLiveInputNumChannels
> = core.serialization.number() as unknown as core.serialization.Schema<
  any,
  DubbingLiveInputNumChannels
>;

export type DubbingLiveInputNumChannels = 1 | 2;
