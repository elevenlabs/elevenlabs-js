import * as core from '../../core';

export const ChapterState = {
  Default: 'default',
  Converting: 'converting',
} as const;

export type ChapterState = (typeof ChapterState)[keyof typeof ChapterState];

export const chapterState: core.serialization.Schema<any, ChapterState> = core.serialization.enum_([
  'default',
  'converting',
]);
