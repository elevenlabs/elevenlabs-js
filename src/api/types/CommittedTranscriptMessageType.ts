import * as core from '../../core';

export const CommittedTranscriptMessageType = {
  CommittedTranscript: 'committed_transcript',
} as const;

export type CommittedTranscriptMessageType =
  (typeof CommittedTranscriptMessageType)[keyof typeof CommittedTranscriptMessageType];

export const committedTranscriptMessageType: core.serialization.Schema<
  any,
  CommittedTranscriptMessageType
> = core.serialization.stringLiteral('committed_transcript');
