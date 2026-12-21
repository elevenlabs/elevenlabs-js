import * as core from '../../core';

export const DubbingInputAudioChunkMessageType = {
  InputAudioChunk: 'input_audio_chunk',
} as const;

export type DubbingInputAudioChunkMessageType =
  (typeof DubbingInputAudioChunkMessageType)[keyof typeof DubbingInputAudioChunkMessageType];

export const dubbingInputAudioChunkMessageType: core.serialization.Schema<
  any,
  DubbingInputAudioChunkMessageType
> = core.serialization.stringLiteral('input_audio_chunk');
