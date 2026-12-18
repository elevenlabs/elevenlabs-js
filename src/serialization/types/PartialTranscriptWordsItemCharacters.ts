import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { partialTranscriptWordsItemCharactersItem } from '../../api/types/PartialTranscriptWordsItemCharactersItem';
import type { PartialTranscriptWordsItemCharactersItem } from './PartialTranscriptWordsItemCharactersItem';

export const PartialTranscriptWordsItemCharacters: core.serialization.Schema<
  PartialTranscriptWordsItemCharacters.Raw,
  ElevenLabs.PartialTranscriptWordsItemCharacters
> = core.serialization.list(
  core.serialization.lazy(() => partialTranscriptWordsItemCharactersItem),
);

export declare namespace PartialTranscriptWordsItemCharacters {
  export type Raw = PartialTranscriptWordsItemCharactersItem.Raw[];
}
