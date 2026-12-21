import * as core from '../../core';

export const ChapterContentParagraphTtsNodeInputModelType = {
  TtsNode: 'tts_node',
} as const;

export type ChapterContentParagraphTtsNodeInputModelType =
  (typeof ChapterContentParagraphTtsNodeInputModelType)[keyof typeof ChapterContentParagraphTtsNodeInputModelType];

export const chapterContentParagraphTtsNodeInputModelType: core.serialization.Schema<
  any,
  ChapterContentParagraphTtsNodeInputModelType
> = core.serialization.stringLiteral('tts_node');
