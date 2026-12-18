import * as core from '../../core';

export interface VoiceSamplePreviewResponseModel {
  /** The base64 encoded audio. */
  audioBase64: string;
  /** The ID of the voice. */
  voiceId: string;
  /** The ID of the sample. */
  sampleId: string;
  /** The media type of the audio. */
  mediaType: string;
  /** The duration of the audio in seconds. */
  durationSecs?: number;
}
/**
 * zurg schema for the VoiceSamplePreviewResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSamplePreviewResponseModel: core.serialization.Schema<
  any,
  VoiceSamplePreviewResponseModel
> = core.serialization.object({
  audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  sampleId: core.serialization.property('sample_id', core.serialization.string()),
  mediaType: core.serialization.property('media_type', core.serialization.string()),
  durationSecs: core.serialization.property(
    'duration_secs',
    core.serialization.number().optional(),
  ),
});
export const voiceSamplePreviewResponseModelResponse = voiceSamplePreviewResponseModel;
export const voiceSamplePreviewResponseModelRequest = voiceSamplePreviewResponseModel;
