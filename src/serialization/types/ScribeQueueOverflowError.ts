import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeQueueOverflowErrorRequest,
  scribeQueueOverflowErrorResponse,
} from '../../api/types/ScribeQueueOverflowError';
import type { ScribeQueueOverflowErrorMessageType } from './ScribeQueueOverflowErrorMessageType';

export const ScribeQueueOverflowError: core.serialization.Schema<
  ScribeQueueOverflowError.Raw,
  ElevenLabs.ScribeQueueOverflowError
> = scribeQueueOverflowErrorResponse;

export declare namespace ScribeQueueOverflowError {
  export interface Raw {
    message_type: ScribeQueueOverflowErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
