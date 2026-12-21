import * as core from '../../core';
import {
  MusicUploadResponseCompositionPlan,
  musicUploadResponseCompositionPlan,
} from './MusicUploadResponseCompositionPlan';
import { WordTimestamp, wordTimestamp } from './WordTimestamp';

/**
 * Response model for music upload endpoint.
 */
export interface MusicUploadResponse {
  /** Unique identifier for the uploaded song */
  songId: string;
  /** The composition plan extracted from the uploaded song. Only present if `extract_composition_plan` was provided in the request body. */
  compositionPlan?: MusicUploadResponseCompositionPlan;
  /** Word-level timestamps transcribed from the uploaded song. Only present if `with_timestamps` was True in the request body */
  wordsTimestamps?: WordTimestamp[];
  /** A low-resolution waveform of the uploaded song, for showing a preview of it. Holds 4 values per second of audio, from -1000 to 1000. Stereo is mixed down to a single channel. Only present if `with_waveform_visual` was True in the request body. */
  waveformVisual?: number[];
}
/**
 * zurg schema for the MusicUploadResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const musicUploadResponse: core.serialization.Schema<any, MusicUploadResponse> =
  core.serialization.object({
    songId: core.serialization.property('song_id', core.serialization.string()),
    compositionPlan: core.serialization.property(
      'composition_plan',
      core.serialization.lazy(() => musicUploadResponseCompositionPlan).optional(),
    ),
    wordsTimestamps: core.serialization.property(
      'words_timestamps',
      core.serialization.list(core.serialization.lazy(() => wordTimestamp)).optional(),
    ),
    waveformVisual: core.serialization.property(
      'waveform_visual',
      core.serialization.list(core.serialization.number()).optional(),
    ),
  });
export const musicUploadResponseResponse = musicUploadResponse;
export const musicUploadResponseRequest = musicUploadResponse;
