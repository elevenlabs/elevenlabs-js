import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateRateLimitedErrorRequest,
  translateRateLimitedErrorResponse,
} from '../../api/types/TranslateRateLimitedError';
import type { TranslateRateLimitedErrorMessageType } from './TranslateRateLimitedErrorMessageType';

export const TranslateRateLimitedError: core.serialization.Schema<
  TranslateRateLimitedError.Raw,
  ElevenLabs.TranslateRateLimitedError
> = translateRateLimitedErrorResponse as unknown as core.serialization.Schema<
  TranslateRateLimitedError.Raw,
  ElevenLabs.TranslateRateLimitedError
>;

export declare namespace TranslateRateLimitedError {
  export interface Raw {
    message_type: TranslateRateLimitedErrorMessageType.Raw;
    error: string;
  }
}
