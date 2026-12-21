import * as core from '../../../../core';

export const SpeechToSpeechStreamRequestFileFormat = {
  PcmS16Le16: 'pcm_s16le_16',
  Other: 'other',
} as const;

export type SpeechToSpeechStreamRequestFileFormat =
  (typeof SpeechToSpeechStreamRequestFileFormat)[keyof typeof SpeechToSpeechStreamRequestFileFormat];

export const speechToSpeechStreamRequestFileFormat: core.serialization.Schema<
  any,
  SpeechToSpeechStreamRequestFileFormat
> = core.serialization.enum_(['pcm_s16le_16', 'other']);
