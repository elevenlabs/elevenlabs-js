import * as core from '../../core';

export const DubbingTranscriptsResponseModelTranscriptFormat = {
  Srt: 'srt',
  Webvtt: 'webvtt',
  Json: 'json',
} as const;

export type DubbingTranscriptsResponseModelTranscriptFormat =
  (typeof DubbingTranscriptsResponseModelTranscriptFormat)[keyof typeof DubbingTranscriptsResponseModelTranscriptFormat];

export const dubbingTranscriptsResponseModelTranscriptFormat: core.serialization.Schema<
  any,
  DubbingTranscriptsResponseModelTranscriptFormat
> = core.serialization.enum_(['srt', 'webvtt', 'json']);
