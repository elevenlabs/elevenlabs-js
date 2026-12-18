import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptWithTimestampsWordsItemCharactersItem } from '../../api/types/CommittedTranscriptWithTimestampsWordsItemCharactersItem';
import type { CommittedTranscriptWithTimestampsWordsItemCharactersItem } from './CommittedTranscriptWithTimestampsWordsItemCharactersItem';

export const CommittedTranscriptWithTimestampsWordsItemCharacters: core.serialization.Schema<
  CommittedTranscriptWithTimestampsWordsItemCharacters.Raw,
  ElevenLabs.CommittedTranscriptWithTimestampsWordsItemCharacters
> = core.serialization.list(
  core.serialization.lazy(() => committedTranscriptWithTimestampsWordsItemCharactersItem),
);

export declare namespace CommittedTranscriptWithTimestampsWordsItemCharacters {
  export type Raw = CommittedTranscriptWithTimestampsWordsItemCharactersItem.Raw[];
}
