import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptWithTimestampsWordsItem } from '../../api/types/CommittedTranscriptWithTimestampsWordsItem';
import type { CommittedTranscriptWithTimestampsWordsItem } from './CommittedTranscriptWithTimestampsWordsItem';

export const CommittedTranscriptWithTimestampsWords: core.serialization.Schema<
  CommittedTranscriptWithTimestampsWords.Raw,
  ElevenLabs.CommittedTranscriptWithTimestampsWords
> = core.serialization.list(
  core.serialization.lazy(() => committedTranscriptWithTimestampsWordsItem),
);

export declare namespace CommittedTranscriptWithTimestampsWords {
  export type Raw = CommittedTranscriptWithTimestampsWordsItem.Raw[];
}
