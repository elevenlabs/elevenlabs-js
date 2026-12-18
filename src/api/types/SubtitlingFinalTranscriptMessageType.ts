import * as core from '../../core';

export const SubtitlingFinalTranscriptMessageType = {
  FinalTranscript: 'final_transcript',
} as const;

export type SubtitlingFinalTranscriptMessageType =
  (typeof SubtitlingFinalTranscriptMessageType)[keyof typeof SubtitlingFinalTranscriptMessageType];

export const subtitlingFinalTranscriptMessageType: core.serialization.Schema<
  any,
  SubtitlingFinalTranscriptMessageType
> = core.serialization.stringLiteral('final_transcript');
