import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeChunkSizeExceededErrorMessageType } from '../../api/types/ScribeChunkSizeExceededErrorMessageType';

export const ScribeChunkSizeExceededErrorMessageType: core.serialization.Schema<
  ScribeChunkSizeExceededErrorMessageType.Raw,
  ElevenLabs.ScribeChunkSizeExceededErrorMessageType
> = scribeChunkSizeExceededErrorMessageType;

export declare namespace ScribeChunkSizeExceededErrorMessageType {
  export type Raw = 'chunk_size_exceeded';
}
