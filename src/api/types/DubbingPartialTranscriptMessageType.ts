import * as core from '../../core';

export const DubbingPartialTranscriptMessageType = {
  PartialTranscript: 'partial_transcript',
} as const;

export type DubbingPartialTranscriptMessageType =
  (typeof DubbingPartialTranscriptMessageType)[keyof typeof DubbingPartialTranscriptMessageType];

export const dubbingPartialTranscriptMessageType: core.serialization.Schema<
  any,
  DubbingPartialTranscriptMessageType
> = core.serialization.stringLiteral('partial_transcript');
