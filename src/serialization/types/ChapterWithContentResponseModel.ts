import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterWithContentResponseModelRequest,
  chapterWithContentResponseModelResponse,
} from '../../api/types/ChapterWithContentResponseModel';
import type { ChapterContentResponseModel } from './ChapterContentResponseModel';
import type { ChapterStatisticsResponse } from './ChapterStatisticsResponse';
import type { ChapterWithContentResponseModelState } from './ChapterWithContentResponseModelState';

export const ChapterWithContentResponseModel: core.serialization.Schema<
  ChapterWithContentResponseModel.Raw,
  ElevenLabs.ChapterWithContentResponseModel
> = chapterWithContentResponseModelResponse;

export declare namespace ChapterWithContentResponseModel {
  export interface Raw {
    chapter_id: string;
    name: string;
    last_conversion_date_unix?: number | null;
    conversion_progress?: number | null;
    can_be_downloaded: boolean;
    state: ChapterWithContentResponseModelState.Raw;
    has_video?: boolean | null;
    has_visual_content?: boolean | null;
    voice_ids?: string[] | null;
    statistics?: ChapterStatisticsResponse.Raw | null;
    last_conversion_error?: string | null;
    content: ChapterContentResponseModel.Raw;
  }
}
