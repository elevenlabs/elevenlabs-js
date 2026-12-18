import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeChunkSizeExceededErrorRequest,
  scribeChunkSizeExceededErrorResponse,
} from '../../api/types/ScribeChunkSizeExceededError';
import type { ScribeChunkSizeExceededErrorMessageType } from './ScribeChunkSizeExceededErrorMessageType';

export const ScribeChunkSizeExceededError: core.serialization.Schema<
  ScribeChunkSizeExceededError.Raw,
  ElevenLabs.ScribeChunkSizeExceededError
> = scribeChunkSizeExceededErrorResponse;

export declare namespace ScribeChunkSizeExceededError {
  export interface Raw {
    message_type: ScribeChunkSizeExceededErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
