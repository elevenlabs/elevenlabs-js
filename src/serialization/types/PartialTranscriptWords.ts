import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { partialTranscriptWordsItem } from '../../api/types/PartialTranscriptWordsItem';
import type { PartialTranscriptWordsItem } from './PartialTranscriptWordsItem';

export const PartialTranscriptWords: core.serialization.Schema<
  PartialTranscriptWords.Raw,
  ElevenLabs.PartialTranscriptWords
> = core.serialization.list(core.serialization.lazy(() => partialTranscriptWordsItem));

export declare namespace PartialTranscriptWords {
  export type Raw = PartialTranscriptWordsItem.Raw[];
}
