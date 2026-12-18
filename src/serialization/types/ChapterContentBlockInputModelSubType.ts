import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chapterContentBlockInputModelSubType } from '../../api/types/ChapterContentBlockInputModelSubType';

export const ChapterContentBlockInputModelSubType: core.serialization.Schema<
  ChapterContentBlockInputModelSubType.Raw,
  ElevenLabs.ChapterContentBlockInputModelSubType
> = chapterContentBlockInputModelSubType;

export declare namespace ChapterContentBlockInputModelSubType {
  export type Raw = 'p' | 'h1' | 'h2' | 'h3';
}
