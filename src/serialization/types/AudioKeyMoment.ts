import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioKeyMomentRequest, audioKeyMomentResponse } from '../../api/types/AudioKeyMoment';

export const AudioKeyMoment: core.serialization.Schema<
  AudioKeyMoment.Raw,
  ElevenLabs.AudioKeyMoment
> = audioKeyMomentResponse;

export declare namespace AudioKeyMoment {
  export interface Raw {
    timestamp_ms: number;
    type: string;
    description: string;
  }
}
