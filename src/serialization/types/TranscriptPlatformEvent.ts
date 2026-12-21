import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transcriptPlatformEvent } from '../../api/types/TranscriptPlatformEvent';

export const TranscriptPlatformEvent: core.serialization.Schema<
  TranscriptPlatformEvent.Raw,
  ElevenLabs.TranscriptPlatformEvent
> = transcriptPlatformEvent;

export declare namespace TranscriptPlatformEvent {
  export type Raw = 'user_turn_timeout' | 'skip_turn_wait_elapsed' | 'turn_stopped';
}
