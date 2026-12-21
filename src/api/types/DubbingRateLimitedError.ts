import * as core from '../../core';
import {
  DubbingRateLimitedErrorMessageType,
  dubbingRateLimitedErrorMessageType,
} from './DubbingRateLimitedErrorMessageType';

export interface DubbingRateLimitedError {
  messageType: 'rate_limited';
  error: string;
}
/**
 * zurg schema for the DubbingRateLimitedError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingRateLimitedError: core.serialization.Schema<any, DubbingRateLimitedError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingRateLimitedError>;
export const dubbingRateLimitedErrorResponse = dubbingRateLimitedError;
export const dubbingRateLimitedErrorRequest = dubbingRateLimitedError;
