import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeResourceExhaustedErrorRequest,
  scribeResourceExhaustedErrorResponse,
} from '../../api/types/ScribeResourceExhaustedError';
import type { ScribeResourceExhaustedErrorMessageType } from './ScribeResourceExhaustedErrorMessageType';

export const ScribeResourceExhaustedError: core.serialization.Schema<
  ScribeResourceExhaustedError.Raw,
  ElevenLabs.ScribeResourceExhaustedError
> = scribeResourceExhaustedErrorResponse;

export declare namespace ScribeResourceExhaustedError {
  export interface Raw {
    message_type: ScribeResourceExhaustedErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
