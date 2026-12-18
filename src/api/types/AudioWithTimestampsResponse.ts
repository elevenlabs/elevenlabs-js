import * as core from '../../core';
import {
  CharacterAlignmentResponseModel,
  characterAlignmentResponseModel,
} from './CharacterAlignmentResponseModel';

export interface AudioWithTimestampsResponse {
  /** Base64 encoded audio data */
  audioBase64: string;
  /** Timestamp information for each character in the original text */
  alignment?: CharacterAlignmentResponseModel;
  /** Timestamp information for each character in the normalized text */
  normalizedAlignment?: CharacterAlignmentResponseModel;
}
/**
 * zurg schema for the AudioWithTimestampsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioWithTimestampsResponse: core.serialization.Schema<
  any,
  AudioWithTimestampsResponse
> = core.serialization.object({
  audioBase64: core.serialization.property('audio_base64', core.serialization.string()),
  alignment: core.serialization.lazy(() => characterAlignmentResponseModel).optional(),
  normalizedAlignment: core.serialization.property(
    'normalized_alignment',
    core.serialization.lazy(() => characterAlignmentResponseModel).optional(),
  ),
});
export const audioWithTimestampsResponseResponse = audioWithTimestampsResponse;
export const audioWithTimestampsResponseRequest = audioWithTimestampsResponse;
