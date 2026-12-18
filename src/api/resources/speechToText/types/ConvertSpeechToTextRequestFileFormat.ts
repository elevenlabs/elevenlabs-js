import * as core from '../../../../core';

export const ConvertSpeechToTextRequestFileFormat = {
  PcmS16Le16: 'pcm_s16le_16',
  Other: 'other',
} as const;

export type ConvertSpeechToTextRequestFileFormat =
  (typeof ConvertSpeechToTextRequestFileFormat)[keyof typeof ConvertSpeechToTextRequestFileFormat];

export const convertSpeechToTextRequestFileFormat: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestFileFormat
> = core.serialization.enum_(['pcm_s16le_16', 'other']);
