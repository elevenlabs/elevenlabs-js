import * as core from '../../core';
import {
  SubtitlingRateLimitedErrorMessageType,
  subtitlingRateLimitedErrorMessageType,
} from './SubtitlingRateLimitedErrorMessageType';

export interface SubtitlingRateLimitedError {
  messageType: 'rate_limited';
  error: string;
}
/**
 * zurg schema for the SubtitlingRateLimitedError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingRateLimitedError: core.serialization.Schema<
  any,
  SubtitlingRateLimitedError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingRateLimitedError>;
export const subtitlingRateLimitedErrorResponse = subtitlingRateLimitedError;
export const subtitlingRateLimitedErrorRequest = subtitlingRateLimitedError;
