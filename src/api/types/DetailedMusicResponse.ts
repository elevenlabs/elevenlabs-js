import * as core from '../../core';
import {
  DetailedMusicResponseCompositionPlan,
  detailedMusicResponseCompositionPlan,
} from './DetailedMusicResponseCompositionPlan';
import { SongMetadata, songMetadata } from './SongMetadata';
import { WordTimestamp, wordTimestamp } from './WordTimestamp';

/**
 * Response model for structured music generation endpoint
 */
export interface DetailedMusicResponse {
  /** The composition plan used to generate the song */
  compositionPlan: DetailedMusicResponseCompositionPlan;
  songMetadata: SongMetadata;
  /** The timestamps of the words in the generated song */
  wordsTimestamps?: WordTimestamp[];
  /** A low-resolution waveform of the generated song, for showing a preview of it. Holds 4 values per second of audio, from -1000 to 1000. Stereo is mixed down to a single channel. Only present if `with_waveform_visual` was True in the request body. */
  waveformVisual?: number[];
}
/**
 * zurg schema for the DetailedMusicResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const detailedMusicResponse: core.serialization.Schema<any, DetailedMusicResponse> =
  core.serialization.object({
    compositionPlan: core.serialization.property(
      'composition_plan',
      core.serialization.lazy(() => detailedMusicResponseCompositionPlan),
    ),
    songMetadata: core.serialization.property(
      'song_metadata',
      core.serialization.lazy(() => songMetadata),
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
export const detailedMusicResponseResponse = detailedMusicResponse;
export const detailedMusicResponseRequest = detailedMusicResponse;
