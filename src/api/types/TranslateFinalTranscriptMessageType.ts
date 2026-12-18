import * as core from '../../core';

export const TranslateFinalTranscriptMessageType = {
  FinalTranscript: 'final_transcript',
} as const;

export type TranslateFinalTranscriptMessageType =
  (typeof TranslateFinalTranscriptMessageType)[keyof typeof TranslateFinalTranscriptMessageType];

export const translateFinalTranscriptMessageType: core.serialization.Schema<
  any,
  TranslateFinalTranscriptMessageType
> = core.serialization.stringLiteral('final_transcript');
