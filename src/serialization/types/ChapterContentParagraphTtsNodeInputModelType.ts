import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chapterContentParagraphTtsNodeInputModelType } from '../../api/types/ChapterContentParagraphTtsNodeInputModelType';

export const ChapterContentParagraphTtsNodeInputModelType: core.serialization.Schema<
  ChapterContentParagraphTtsNodeInputModelType.Raw,
  ElevenLabs.ChapterContentParagraphTtsNodeInputModelType
> = chapterContentParagraphTtsNodeInputModelType;

export declare namespace ChapterContentParagraphTtsNodeInputModelType {
  export type Raw = 'tts_node';
}
