import * as core from '../../core';

export const ScribeChunkSizeExceededErrorMessageType = {
  ChunkSizeExceeded: 'chunk_size_exceeded',
} as const;

export type ScribeChunkSizeExceededErrorMessageType =
  (typeof ScribeChunkSizeExceededErrorMessageType)[keyof typeof ScribeChunkSizeExceededErrorMessageType];

export const scribeChunkSizeExceededErrorMessageType: core.serialization.Schema<
  any,
  ScribeChunkSizeExceededErrorMessageType
> = core.serialization.stringLiteral('chunk_size_exceeded');
