import * as core from '../../../../core';

export const dubbingLiveMaxLagS: core.serialization.Schema<any, DubbingLiveMaxLagS> =
  core.serialization.number() as unknown as core.serialization.Schema<any, DubbingLiveMaxLagS>;

export type DubbingLiveMaxLagS = 7 | 8 | 9 | 10 | 12 | 15 | 18 | 20 | 25 | 30;
