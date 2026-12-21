import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeQuotaExceededErrorRequest,
  scribeQuotaExceededErrorResponse,
} from '../../api/types/ScribeQuotaExceededError';
import type { ScribeQuotaExceededErrorMessageType } from './ScribeQuotaExceededErrorMessageType';

export const ScribeQuotaExceededError: core.serialization.Schema<
  ScribeQuotaExceededError.Raw,
  ElevenLabs.ScribeQuotaExceededError
> = scribeQuotaExceededErrorResponse;

export declare namespace ScribeQuotaExceededError {
  export interface Raw {
    message_type: ScribeQuotaExceededErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
