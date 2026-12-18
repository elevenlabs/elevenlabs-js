import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeThrottledErrorRequest,
  scribeThrottledErrorResponse,
} from '../../api/types/ScribeThrottledError';
import type { ScribeThrottledErrorMessageType } from './ScribeThrottledErrorMessageType';

export const ScribeThrottledError: core.serialization.Schema<
  ScribeThrottledError.Raw,
  ElevenLabs.ScribeThrottledError
> = scribeThrottledErrorResponse;

export declare namespace ScribeThrottledError {
  export interface Raw {
    message_type: ScribeThrottledErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
