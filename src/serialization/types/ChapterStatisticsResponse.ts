import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterStatisticsResponseRequest,
  chapterStatisticsResponseResponse,
} from '../../api/types/ChapterStatisticsResponse';
import type { VoiceStatisticsResponseModel } from './VoiceStatisticsResponseModel';

export const ChapterStatisticsResponse: core.serialization.Schema<
  ChapterStatisticsResponse.Raw,
  ElevenLabs.ChapterStatisticsResponse
> = chapterStatisticsResponseResponse;

export declare namespace ChapterStatisticsResponse {
  export interface Raw {
    characters_unconverted: number;
    characters_converted: number;
    paragraphs_converted: number;
    paragraphs_unconverted: number;
    credits_needed_to_convert?: number | null;
    voice_statistics?: VoiceStatisticsResponseModel.Raw[] | null;
  }
}
