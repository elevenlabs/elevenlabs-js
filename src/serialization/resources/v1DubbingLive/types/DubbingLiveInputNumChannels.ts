import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { dubbingLiveInputNumChannels } from '../../../../api/resources/v1DubbingLive/types/DubbingLiveInputNumChannels';

export const DubbingLiveInputNumChannels: core.serialization.Schema<
  DubbingLiveInputNumChannels.Raw,
  ElevenLabs.dubbing.DubbingLiveInputNumChannels
> = dubbingLiveInputNumChannels;

export declare namespace DubbingLiveInputNumChannels {
  export type Raw = 1 | 2;
}
