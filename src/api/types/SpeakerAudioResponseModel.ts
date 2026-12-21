import * as core from '../../core';

export interface SpeakerAudioResponseModel {
  /** The base64 encoded audio. */
  audioBase64: string;
  /** The media type of the audio. */
  mediaType: string;
  /** The duration of the audio in seconds. */
  durationSecs: number;
}
/**
 * zurg schema for the SpeakerAudioResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerAudioResponseModel: core.serialization.Schema<any, SpeakerAudioResponseModel> =
  core.serialization.object({
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
    mediaType: core.serialization.property('media_type', core.serialization.string()),
    durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
  });
export const speakerAudioResponseModelResponse = speakerAudioResponseModel;
export const speakerAudioResponseModelRequest = speakerAudioResponseModel;
