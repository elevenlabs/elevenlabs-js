import * as core from '../../core';
import {
  VoiceStatisticsResponseModel,
  voiceStatisticsResponseModel,
} from './VoiceStatisticsResponseModel';

export interface ChapterStatisticsResponse {
  /** The number of unconverted characters. */
  charactersUnconverted: number;
  /** The number of converted characters. */
  charactersConverted: number;
  /** The number of converted paragraphs. */
  paragraphsConverted: number;
  /** The number of unconverted paragraphs. */
  paragraphsUnconverted: number;
  /** The number of credits needed to convert the remaining paragraphs. */
  creditsNeededToConvert?: number;
  /** Per-voice breakdown of character counts. */
  voiceStatistics?: VoiceStatisticsResponseModel[];
}
/**
 * zurg schema for the ChapterStatisticsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterStatisticsResponse: core.serialization.Schema<any, ChapterStatisticsResponse> =
  core.serialization.object({
    charactersUnconverted: core.serialization.property(
      'characters_unconverted',
      core.serialization.number(),
    ),
    charactersConverted: core.serialization.property(
      'characters_converted',
      core.serialization.number(),
    ),
    paragraphsConverted: core.serialization.property(
      'paragraphs_converted',
      core.serialization.number(),
    ),
    paragraphsUnconverted: core.serialization.property(
      'paragraphs_unconverted',
      core.serialization.number(),
    ),
    creditsNeededToConvert: core.serialization.property(
      'credits_needed_to_convert',
      core.serialization.number().optional(),
    ),
    voiceStatistics: core.serialization.property(
      'voice_statistics',
      core.serialization
        .list(core.serialization.lazy(() => voiceStatisticsResponseModel))
        .optional(),
    ),
  });
export const chapterStatisticsResponseResponse = chapterStatisticsResponse;
export const chapterStatisticsResponseRequest = chapterStatisticsResponse;
