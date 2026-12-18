import * as core from '../../core';

export const InlineAudioReferenceMimeType = {
  AudioMpeg: 'audio/mpeg',
  AudioWav: 'audio/wav',
} as const;

export type InlineAudioReferenceMimeType =
  (typeof InlineAudioReferenceMimeType)[keyof typeof InlineAudioReferenceMimeType];

export const inlineAudioReferenceMimeType: core.serialization.Schema<
  any,
  InlineAudioReferenceMimeType
> = core.serialization.enum_(['audio/mpeg', 'audio/wav']);
