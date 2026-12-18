import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentBlockInputModelRequest,
  chapterContentBlockInputModelResponse,
} from '../../api/types/ChapterContentBlockInputModel';
import type { ChapterContentBlockInputModelSubType } from './ChapterContentBlockInputModelSubType';
import type { ChapterContentParagraphTtsNodeInputModel } from './ChapterContentParagraphTtsNodeInputModel';

export const ChapterContentBlockInputModel: core.serialization.Schema<
  ChapterContentBlockInputModel.Raw,
  ElevenLabs.ChapterContentBlockInputModel
> = chapterContentBlockInputModelResponse;

export declare namespace ChapterContentBlockInputModel {
  export interface Raw {
    sub_type?: ChapterContentBlockInputModelSubType.Raw | null;
    nodes: ChapterContentParagraphTtsNodeInputModel.Raw[];
    block_id?: string | null;
  }
}
