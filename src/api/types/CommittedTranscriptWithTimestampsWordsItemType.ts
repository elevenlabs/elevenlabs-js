import * as core from '../../core';

export const CommittedTranscriptWithTimestampsWordsItemType = {
  Word: 'word',
  Spacing: 'spacing',
  AudioEvent: 'audio_event',
} as const;

export type CommittedTranscriptWithTimestampsWordsItemType =
  (typeof CommittedTranscriptWithTimestampsWordsItemType)[keyof typeof CommittedTranscriptWithTimestampsWordsItemType];

export const committedTranscriptWithTimestampsWordsItemType: core.serialization.Schema<
  any,
  CommittedTranscriptWithTimestampsWordsItemType
> = core.serialization.enum_(['word', 'spacing', 'audio_event']);
