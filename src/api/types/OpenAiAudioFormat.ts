import * as core from '../../core';

export const OpenAiAudioFormat = {
  AudioPcm: 'audio/pcm',
  AudioPcmu: 'audio/pcmu',
} as const;

export type OpenAiAudioFormat = (typeof OpenAiAudioFormat)[keyof typeof OpenAiAudioFormat];

export const openAiAudioFormat: core.serialization.Schema<any, OpenAiAudioFormat> =
  core.serialization.enum_(['audio/pcm', 'audio/pcmu']);
