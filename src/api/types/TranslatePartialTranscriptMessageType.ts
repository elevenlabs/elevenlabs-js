import * as core from '../../core';

export const TranslatePartialTranscriptMessageType = {
  PartialTranscript: 'partial_transcript',
} as const;

export type TranslatePartialTranscriptMessageType =
  (typeof TranslatePartialTranscriptMessageType)[keyof typeof TranslatePartialTranscriptMessageType];

export const translatePartialTranscriptMessageType: core.serialization.Schema<
  any,
  TranslatePartialTranscriptMessageType
> = core.serialization.stringLiteral('partial_transcript');
