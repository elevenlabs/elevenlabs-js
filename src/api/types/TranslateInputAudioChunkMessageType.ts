import * as core from '../../core';

export const TranslateInputAudioChunkMessageType = {
  InputAudioChunk: 'input_audio_chunk',
} as const;

export type TranslateInputAudioChunkMessageType =
  (typeof TranslateInputAudioChunkMessageType)[keyof typeof TranslateInputAudioChunkMessageType];

export const translateInputAudioChunkMessageType: core.serialization.Schema<
  any,
  TranslateInputAudioChunkMessageType
> = core.serialization.stringLiteral('input_audio_chunk');
