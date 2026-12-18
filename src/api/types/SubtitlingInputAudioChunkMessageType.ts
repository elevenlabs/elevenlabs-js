import * as core from '../../core';

export const SubtitlingInputAudioChunkMessageType = {
  InputAudioChunk: 'input_audio_chunk',
} as const;

export type SubtitlingInputAudioChunkMessageType =
  (typeof SubtitlingInputAudioChunkMessageType)[keyof typeof SubtitlingInputAudioChunkMessageType];

export const subtitlingInputAudioChunkMessageType: core.serialization.Schema<
  any,
  SubtitlingInputAudioChunkMessageType
> = core.serialization.stringLiteral('input_audio_chunk');
