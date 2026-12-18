import * as core from '../../core';

export const DiarizedTranscriptMessageType = {
  DiarizedTranscript: 'diarized_transcript',
} as const;

export type DiarizedTranscriptMessageType =
  (typeof DiarizedTranscriptMessageType)[keyof typeof DiarizedTranscriptMessageType];

export const diarizedTranscriptMessageType: core.serialization.Schema<
  any,
  DiarizedTranscriptMessageType
> = core.serialization.stringLiteral('diarized_transcript');
