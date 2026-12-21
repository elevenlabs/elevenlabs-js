import * as core from '../../core';

export const DubbingCommittedTranscriptMessageType = {
  CommittedTranscript: 'committed_transcript',
} as const;

export type DubbingCommittedTranscriptMessageType =
  (typeof DubbingCommittedTranscriptMessageType)[keyof typeof DubbingCommittedTranscriptMessageType];

export const dubbingCommittedTranscriptMessageType: core.serialization.Schema<
  any,
  DubbingCommittedTranscriptMessageType
> = core.serialization.stringLiteral('committed_transcript');
