import * as core from '../../core';
import { ChapterState, chapterState } from './ChapterState';
import { ChapterStatisticsResponse, chapterStatisticsResponse } from './ChapterStatisticsResponse';

export interface ChapterResponse {
  /** The ID of the chapter. */
  chapterId: string;
  /** The name of the chapter. */
  name: string;
  /** The last conversion date of the chapter. */
  lastConversionDateUnix?: number;
  /** The conversion progress of the chapter. */
  conversionProgress?: number;
  /** Whether the chapter can be downloaded. */
  canBeDownloaded: boolean;
  /** The state of the chapter. */
  state: ChapterState;
  /** Whether the chapter has a video. */
  hasVideo?: boolean;
  /** Whether the chapter has any visual content (video, image, or text clips). */
  hasVisualContent?: boolean;
  /** List of voice ids used by the chapter */
  voiceIds?: string[];
  /** The statistics of the chapter. */
  statistics?: ChapterStatisticsResponse;
  /** The last conversion error of the chapter. */
  lastConversionError?: string;
}
/**
 * zurg schema for the ChapterResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterResponse: core.serialization.Schema<any, ChapterResponse> =
  core.serialization.object({
    chapterId: core.serialization.property('chapter_id', core.serialization.string()),
    name: core.serialization.string(),
    lastConversionDateUnix: core.serialization.property(
      'last_conversion_date_unix',
      core.serialization.number().optional(),
    ),
    conversionProgress: core.serialization.property(
      'conversion_progress',
      core.serialization.number().optional(),
    ),
    canBeDownloaded: core.serialization.property('can_be_downloaded', core.serialization.boolean()),
    state: core.serialization.lazy(() => chapterState),
    hasVideo: core.serialization.property('has_video', core.serialization.boolean().optional()),
    hasVisualContent: core.serialization.property(
      'has_visual_content',
      core.serialization.boolean().optional(),
    ),
    voiceIds: core.serialization.property(
      'voice_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    statistics: core.serialization.lazy(() => chapterStatisticsResponse).optional(),
    lastConversionError: core.serialization.property(
      'last_conversion_error',
      core.serialization.string().optional(),
    ),
  });
export const chapterResponseResponse = chapterResponse;
export const chapterResponseRequest = chapterResponse;
