import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioInputPacing } from '../../api/types/AudioInputPacing';

export const AudioInputPacing: core.serialization.Schema<
  AudioInputPacing.Raw,
  ElevenLabs.AudioInputPacing
> = audioInputPacing;

export declare namespace AudioInputPacing {
  export type Raw = 'realtime' | 'bursty';
}
