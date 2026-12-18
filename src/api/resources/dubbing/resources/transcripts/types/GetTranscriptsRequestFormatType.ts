import * as core from '../../../../../../core';

export const GetTranscriptsRequestFormatType = {
  Srt: 'srt',
  Webvtt: 'webvtt',
  Json: 'json',
} as const;

export type GetTranscriptsRequestFormatType =
  (typeof GetTranscriptsRequestFormatType)[keyof typeof GetTranscriptsRequestFormatType];

export const getTranscriptsRequestFormatType: core.serialization.Schema<
  any,
  GetTranscriptsRequestFormatType
> = core.serialization.enum_(['srt', 'webvtt', 'json']);
