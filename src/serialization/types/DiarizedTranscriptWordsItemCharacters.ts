import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { diarizedTranscriptWordsItemCharactersItem } from '../../api/types/DiarizedTranscriptWordsItemCharactersItem';
import type { DiarizedTranscriptWordsItemCharactersItem } from './DiarizedTranscriptWordsItemCharactersItem';

export const DiarizedTranscriptWordsItemCharacters: core.serialization.Schema<
  DiarizedTranscriptWordsItemCharacters.Raw,
  ElevenLabs.DiarizedTranscriptWordsItemCharacters
> = core.serialization.list(
  core.serialization.lazy(() => diarizedTranscriptWordsItemCharactersItem),
);

export declare namespace DiarizedTranscriptWordsItemCharacters {
  export type Raw = DiarizedTranscriptWordsItemCharactersItem.Raw[];
}
