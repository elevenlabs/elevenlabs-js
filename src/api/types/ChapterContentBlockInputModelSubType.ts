import * as core from '../../core';

export const ChapterContentBlockInputModelSubType = {
  P: 'p',
  H1: 'h1',
  H2: 'h2',
  H3: 'h3',
} as const;

export type ChapterContentBlockInputModelSubType =
  (typeof ChapterContentBlockInputModelSubType)[keyof typeof ChapterContentBlockInputModelSubType];

export const chapterContentBlockInputModelSubType: core.serialization.Schema<
  any,
  ChapterContentBlockInputModelSubType
> = core.serialization.enum_(['p', 'h1', 'h2', 'h3']);
