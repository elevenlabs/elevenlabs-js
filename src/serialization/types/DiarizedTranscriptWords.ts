import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { diarizedTranscriptWordsItem } from '../../api/types/DiarizedTranscriptWordsItem';
import type { DiarizedTranscriptWordsItem } from './DiarizedTranscriptWordsItem';

export const DiarizedTranscriptWords: core.serialization.Schema<
  DiarizedTranscriptWords.Raw,
  ElevenLabs.DiarizedTranscriptWords
> = core.serialization.list(core.serialization.lazy(() => diarizedTranscriptWordsItem));

export declare namespace DiarizedTranscriptWords {
  export type Raw = DiarizedTranscriptWordsItem.Raw[];
}
