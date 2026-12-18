import * as core from '../../core';

export const ElevenMultilingualV2RequestOutputFormat = {
  Mp32205032: 'mp3_22050_32',
  Mp32400048: 'mp3_24000_48',
  Mp34410032: 'mp3_44100_32',
  Mp34410064: 'mp3_44100_64',
  Mp34410096: 'mp3_44100_96',
  Mp344100128: 'mp3_44100_128',
  Mp344100192: 'mp3_44100_192',
} as const;

export type ElevenMultilingualV2RequestOutputFormat =
  (typeof ElevenMultilingualV2RequestOutputFormat)[keyof typeof ElevenMultilingualV2RequestOutputFormat];

export const elevenMultilingualV2RequestOutputFormat: core.serialization.Schema<
  any,
  ElevenMultilingualV2RequestOutputFormat
> = core.serialization.enum_([
  'mp3_22050_32',
  'mp3_24000_48',
  'mp3_44100_32',
  'mp3_44100_64',
  'mp3_44100_96',
  'mp3_44100_128',
  'mp3_44100_192',
]);
