import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chapterResponseRequest, chapterResponseResponse } from '../../api/types/ChapterResponse';
import type { ChapterState } from './ChapterState';
import type { ChapterStatisticsResponse } from './ChapterStatisticsResponse';

export const ChapterResponse: core.serialization.Schema<
  ChapterResponse.Raw,
  ElevenLabs.ChapterResponse
> = chapterResponseResponse;

export declare namespace ChapterResponse {
  export interface Raw {
    chapter_id: string;
    name: string;
    last_conversion_date_unix?: number | null;
    conversion_progress?: number | null;
    can_be_downloaded: boolean;
    state: ChapterState.Raw;
    has_video?: boolean | null;
    has_visual_content?: boolean | null;
    voice_ids?: string[] | null;
    statistics?: ChapterStatisticsResponse.Raw | null;
    last_conversion_error?: string | null;
  }
}
