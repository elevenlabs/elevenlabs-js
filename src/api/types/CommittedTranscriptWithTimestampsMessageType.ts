import * as core from '../../core';

export const CommittedTranscriptWithTimestampsMessageType = {
  CommittedTranscriptWithTimestamps: 'committed_transcript_with_timestamps',
} as const;

export type CommittedTranscriptWithTimestampsMessageType =
  (typeof CommittedTranscriptWithTimestampsMessageType)[keyof typeof CommittedTranscriptWithTimestampsMessageType];

export const committedTranscriptWithTimestampsMessageType: core.serialization.Schema<
  any,
  CommittedTranscriptWithTimestampsMessageType
> = core.serialization.stringLiteral('committed_transcript_with_timestamps');
