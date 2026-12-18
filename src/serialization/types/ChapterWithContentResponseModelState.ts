import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chapterWithContentResponseModelState } from '../../api/types/ChapterWithContentResponseModelState';

export const ChapterWithContentResponseModelState: core.serialization.Schema<
  ChapterWithContentResponseModelState.Raw,
  ElevenLabs.ChapterWithContentResponseModelState
> = chapterWithContentResponseModelState;

export declare namespace ChapterWithContentResponseModelState {
  export type Raw = 'default' | 'converting';
}
