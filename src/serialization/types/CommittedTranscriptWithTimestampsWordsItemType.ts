import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptWithTimestampsWordsItemType } from '../../api/types/CommittedTranscriptWithTimestampsWordsItemType';

export const CommittedTranscriptWithTimestampsWordsItemType: core.serialization.Schema<
  CommittedTranscriptWithTimestampsWordsItemType.Raw,
  ElevenLabs.CommittedTranscriptWithTimestampsWordsItemType
> = committedTranscriptWithTimestampsWordsItemType;

export declare namespace CommittedTranscriptWithTimestampsWordsItemType {
  export type Raw = 'word' | 'spacing' | 'audio_event';
}
