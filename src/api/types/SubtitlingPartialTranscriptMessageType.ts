import * as core from '../../core';

export const SubtitlingPartialTranscriptMessageType = {
  PartialTranscript: 'partial_transcript',
} as const;

export type SubtitlingPartialTranscriptMessageType =
  (typeof SubtitlingPartialTranscriptMessageType)[keyof typeof SubtitlingPartialTranscriptMessageType];

export const subtitlingPartialTranscriptMessageType: core.serialization.Schema<
  any,
  SubtitlingPartialTranscriptMessageType
> = core.serialization.stringLiteral('partial_transcript');
