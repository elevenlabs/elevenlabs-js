import * as core from '../../core';
import {
  AudioResponseAudioEventAlignment,
  audioResponseAudioEventAlignment,
} from './AudioResponseAudioEventAlignment';

export interface AudioResponseAudioEvent {
  audioBase64: string;
  eventId: number;
  /** Character-level timing data for the audio chunk, useful for synchronized text display or lip-syncing. */
  alignment?: AudioResponseAudioEventAlignment;
  /** Whether this is the last audio chunk of the current agent response. */
  isFinal?: boolean;
}
/**
 * zurg schema for the AudioResponseAudioEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioResponseAudioEvent: core.serialization.Schema<any, AudioResponseAudioEvent> =
  core.serialization.object({
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
    eventId: core.serialization.property('event_id', core.serialization.number()),
    alignment: core.serialization.lazy(() => audioResponseAudioEventAlignment).optional(),
    isFinal: core.serialization.property('is_final', core.serialization.boolean().optional()),
  });
export const audioResponseAudioEventResponse = audioResponseAudioEvent;
export const audioResponseAudioEventRequest = audioResponseAudioEvent;
