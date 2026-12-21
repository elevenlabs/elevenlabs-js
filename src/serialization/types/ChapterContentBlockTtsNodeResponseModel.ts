import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentBlockTtsNodeResponseModelRequest,
  chapterContentBlockTtsNodeResponseModelResponse,
} from '../../api/types/ChapterContentBlockTtsNodeResponseModel';

export const ChapterContentBlockTtsNodeResponseModel: core.serialization.Schema<
  ChapterContentBlockTtsNodeResponseModel.Raw,
  ElevenLabs.ChapterContentBlockTtsNodeResponseModel
> = chapterContentBlockTtsNodeResponseModelResponse;

export declare namespace ChapterContentBlockTtsNodeResponseModel {
  export interface Raw {
    project_voice_ref_id: string;
    text: string;
    voice_id?: string | null;
  }
}
