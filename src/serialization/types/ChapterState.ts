import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chapterState } from '../../api/types/ChapterState';

export const ChapterState: core.serialization.Schema<ChapterState.Raw, ElevenLabs.ChapterState> =
  chapterState;

export declare namespace ChapterState {
  export type Raw = 'default' | 'converting';
}
