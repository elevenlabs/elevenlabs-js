import * as core from '../../core';
import { AudioResponseAudioEvent, audioResponseAudioEvent } from './AudioResponseAudioEvent';
import { AudioResponseType, audioResponseType } from './AudioResponseType';

export interface AudioResponse {
  audioEvent: AudioResponseAudioEvent;
  type?: AudioResponseType;
}
/**
 * zurg schema for the AudioResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioResponse: core.serialization.Schema<any, AudioResponse> =
  core.serialization.object({
    audioEvent: core.serialization.property(
      'audio_event',
      core.serialization.lazy(() => audioResponseAudioEvent),
    ),
    type: core.serialization.lazy(() => audioResponseType).optional(),
  });
export const audioResponseResponse = audioResponse;
export const audioResponseRequest = audioResponse;
