import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { dubbingLiveMaxLagS } from '../../../../api/resources/v1DubbingLive/types/DubbingLiveMaxLagS';

export const DubbingLiveMaxLagS: core.serialization.Schema<
  DubbingLiveMaxLagS.Raw,
  ElevenLabs.dubbing.DubbingLiveMaxLagS
> = dubbingLiveMaxLagS;

export declare namespace DubbingLiveMaxLagS {
  export type Raw = 7 | 8 | 9 | 10 | 12 | 15 | 18 | 20 | 25 | 30;
}
