import * as core from '../../core';
import {
  SubtitlingAuthErrorMessageType,
  subtitlingAuthErrorMessageType,
} from './SubtitlingAuthErrorMessageType';

export interface SubtitlingAuthError {
  messageType: 'auth_error';
  error: string;
}
/**
 * zurg schema for the SubtitlingAuthError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingAuthError: core.serialization.Schema<any, SubtitlingAuthError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SubtitlingAuthError>;
export const subtitlingAuthErrorResponse = subtitlingAuthError;
export const subtitlingAuthErrorRequest = subtitlingAuthError;
