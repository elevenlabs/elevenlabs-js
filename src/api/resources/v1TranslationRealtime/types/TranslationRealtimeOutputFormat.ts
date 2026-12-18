import * as core from '../../../../core';

export const TranslationRealtimeOutputFormat = {
  Mp32205032: 'mp3_22050_32',
  Mp34410032: 'mp3_44100_32',
  Mp34410064: 'mp3_44100_64',
  Mp34410096: 'mp3_44100_96',
  Mp344100128: 'mp3_44100_128',
  Mp344100192: 'mp3_44100_192',
  Pcm16000: 'pcm_16000',
  Pcm22050: 'pcm_22050',
  Pcm24000: 'pcm_24000',
  Pcm44100: 'pcm_44100',
  Ulaw8000: 'ulaw_8000',
} as const;

export type TranslationRealtimeOutputFormat =
  (typeof TranslationRealtimeOutputFormat)[keyof typeof TranslationRealtimeOutputFormat];

export const translationRealtimeOutputFormat: core.serialization.Schema<
  any,
  TranslationRealtimeOutputFormat
> = core.serialization.enum_([
  'mp3_22050_32',
  'mp3_44100_32',
  'mp3_44100_64',
  'mp3_44100_96',
  'mp3_44100_128',
  'mp3_44100_192',
  'pcm_16000',
  'pcm_22050',
  'pcm_24000',
  'pcm_44100',
  'ulaw_8000',
]);
