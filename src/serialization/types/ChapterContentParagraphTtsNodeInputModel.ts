import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentParagraphTtsNodeInputModelRequest,
  chapterContentParagraphTtsNodeInputModelResponse,
} from '../../api/types/ChapterContentParagraphTtsNodeInputModel';
import type { ChapterContentParagraphTtsNodeInputModelType } from './ChapterContentParagraphTtsNodeInputModelType';

export const ChapterContentParagraphTtsNodeInputModel: core.serialization.Schema<
  ChapterContentParagraphTtsNodeInputModel.Raw,
  ElevenLabs.ChapterContentParagraphTtsNodeInputModel
> = chapterContentParagraphTtsNodeInputModelResponse;

export declare namespace ChapterContentParagraphTtsNodeInputModel {
  export interface Raw {
    type: ChapterContentParagraphTtsNodeInputModelType.Raw;
    text: string;
    voice_id: string;
  }
}
