import * as core from '../../core';
import {
  CharacterAlignmentResponseModel,
  characterAlignmentResponseModel,
} from './CharacterAlignmentResponseModel';
import { VoiceSegment, voiceSegment } from './VoiceSegment';

export interface StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel {
  /** Base64 encoded audio data */
  audioBase64: string;
  /** Timestamp information for each character in the original text */
  alignment?: CharacterAlignmentResponseModel;
  /** Timestamp information for each character in the normalized text */
  normalizedAlignment?: CharacterAlignmentResponseModel;
  /** Voice segments for the audio */
  voiceSegments: VoiceSegment[];
}
/**
 * zurg schema for the StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel: core.serialization.Schema<
  any,
  StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel
> = core.serialization.object({
  audioBase64: core.serialization.property('audio_base64', core.serialization.string()),
  alignment: core.serialization.lazy(() => characterAlignmentResponseModel).optional(),
  normalizedAlignment: core.serialization.property(
    'normalized_alignment',
    core.serialization.lazy(() => characterAlignmentResponseModel).optional(),
  ),
  voiceSegments: core.serialization.property(
    'voice_segments',
    core.serialization.list(core.serialization.lazy(() => voiceSegment)),
  ),
});
export const streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelResponse =
  streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel;
export const streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelRequest =
  streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel;
