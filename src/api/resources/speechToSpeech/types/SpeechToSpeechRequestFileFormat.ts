import * as core from '../../../../core';

export const SpeechToSpeechRequestFileFormat = {
  PcmS16Le16: 'pcm_s16le_16',
  Other: 'other',
} as const;

export type SpeechToSpeechRequestFileFormat =
  (typeof SpeechToSpeechRequestFileFormat)[keyof typeof SpeechToSpeechRequestFileFormat];

export const speechToSpeechRequestFileFormat: core.serialization.Schema<
  any,
  SpeechToSpeechRequestFileFormat
> = core.serialization.enum_(['pcm_s16le_16', 'other']);
