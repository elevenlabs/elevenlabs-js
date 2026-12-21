import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeSessionTimeLimitExceededErrorRequest,
  scribeSessionTimeLimitExceededErrorResponse,
} from '../../api/types/ScribeSessionTimeLimitExceededError';
import type { ScribeSessionTimeLimitExceededErrorMessageType } from './ScribeSessionTimeLimitExceededErrorMessageType';

export const ScribeSessionTimeLimitExceededError: core.serialization.Schema<
  ScribeSessionTimeLimitExceededError.Raw,
  ElevenLabs.ScribeSessionTimeLimitExceededError
> = scribeSessionTimeLimitExceededErrorResponse;

export declare namespace ScribeSessionTimeLimitExceededError {
  export interface Raw {
    message_type: ScribeSessionTimeLimitExceededErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
