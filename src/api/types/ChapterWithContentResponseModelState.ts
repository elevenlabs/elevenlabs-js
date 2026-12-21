import * as core from '../../core';

export const ChapterWithContentResponseModelState = {
  Default: 'default',
  Converting: 'converting',
} as const;

export type ChapterWithContentResponseModelState =
  (typeof ChapterWithContentResponseModelState)[keyof typeof ChapterWithContentResponseModelState];

export const chapterWithContentResponseModelState: core.serialization.Schema<
  any,
  ChapterWithContentResponseModelState
> = core.serialization.enum_(['default', 'converting']);
