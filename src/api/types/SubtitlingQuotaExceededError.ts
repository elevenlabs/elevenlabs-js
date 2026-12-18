import * as core from '../../core';
import {
  SubtitlingQuotaExceededErrorMessageType,
  subtitlingQuotaExceededErrorMessageType,
} from './SubtitlingQuotaExceededErrorMessageType';

export interface SubtitlingQuotaExceededError {
  messageType: 'quota_exceeded';
  error: string;
}
/**
 * zurg schema for the SubtitlingQuotaExceededError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingQuotaExceededError: core.serialization.Schema<
  any,
  SubtitlingQuotaExceededError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingQuotaExceededError>;
export const subtitlingQuotaExceededErrorResponse = subtitlingQuotaExceededError;
export const subtitlingQuotaExceededErrorRequest = subtitlingQuotaExceededError;
