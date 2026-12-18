import * as core from '../../core';

export interface VoicePreviewResponseModel {
  /** The base64 encoded audio of the preview. */
  audioBase64: string;
  /** The ID of the generated voice. Use it to create a voice from the preview. */
  generatedVoiceId: string;
  /** The media type of the preview. */
  mediaType: string;
  /** The duration of the preview in seconds. */
  durationSecs: number;
  /** The language of the preview. */
  language?: string;
}
/**
 * zurg schema for the VoicePreviewResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voicePreviewResponseModel: core.serialization.Schema<any, VoicePreviewResponseModel> =
  core.serialization.object({
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
    generatedVoiceId: core.serialization.property(
      'generated_voice_id',
      core.serialization.string(),
    ),
    mediaType: core.serialization.property('media_type', core.serialization.string()),
    durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
    language: core.serialization.string().optional(),
  });
export const voicePreviewResponseModelResponse = voicePreviewResponseModel;
export const voicePreviewResponseModelRequest = voicePreviewResponseModel;
