import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeRateLimitedErrorRequest,
  scribeRateLimitedErrorResponse,
} from '../../api/types/ScribeRateLimitedError';
import type { ScribeRateLimitedErrorMessageType } from './ScribeRateLimitedErrorMessageType';

export const ScribeRateLimitedError: core.serialization.Schema<
  ScribeRateLimitedError.Raw,
  ElevenLabs.ScribeRateLimitedError
> = scribeRateLimitedErrorResponse;

export declare namespace ScribeRateLimitedError {
  export interface Raw {
    message_type: ScribeRateLimitedErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
