import * as core from '../../core';
import {
  TranslateRateLimitedErrorMessageType,
  translateRateLimitedErrorMessageType,
} from './TranslateRateLimitedErrorMessageType';

export interface TranslateRateLimitedError {
  messageType: 'rate_limited';
  error: string;
}
/**
 * zurg schema for the TranslateRateLimitedError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateRateLimitedError: core.serialization.Schema<any, TranslateRateLimitedError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateRateLimitedError>;
export const translateRateLimitedErrorResponse = translateRateLimitedError;
export const translateRateLimitedErrorRequest = translateRateLimitedError;
