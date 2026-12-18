import * as core from '../../core';
import { DetailedMusicResponse, detailedMusicResponse } from './DetailedMusicResponse';

/**
 * Multipart response structure with JSON metadata and binary audio
 */
export interface MultipartMusicResponse {
  /** Response model for structured music generation endpoint */
  metadata: DetailedMusicResponse;
  /** Binary audio data in the requested format */
  audio: string;
}
/**
 * zurg schema for the MultipartMusicResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const multipartMusicResponse: core.serialization.Schema<any, MultipartMusicResponse> =
  core.serialization.object({
    metadata: core.serialization.lazy(() => detailedMusicResponse),
    audio: core.serialization.string(),
  });
export const multipartMusicResponseResponse = multipartMusicResponse;
export const multipartMusicResponseRequest = multipartMusicResponse;
