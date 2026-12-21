import * as core from '../../core';

export const RedactedTranscriptMessageType = {
  RedactedTranscript: 'redacted_transcript',
} as const;

export type RedactedTranscriptMessageType =
  (typeof RedactedTranscriptMessageType)[keyof typeof RedactedTranscriptMessageType];

export const redactedTranscriptMessageType: core.serialization.Schema<
  any,
  RedactedTranscriptMessageType
> = core.serialization.stringLiteral('redacted_transcript');
