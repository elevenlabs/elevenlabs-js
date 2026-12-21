import * as core from '../../core';

export const PartialTranscriptMessageType = {
  PartialTranscript: 'partial_transcript',
} as const;

export type PartialTranscriptMessageType =
  (typeof PartialTranscriptMessageType)[keyof typeof PartialTranscriptMessageType];

export const partialTranscriptMessageType: core.serialization.Schema<
  any,
  PartialTranscriptMessageType
> = core.serialization.stringLiteral('partial_transcript');
