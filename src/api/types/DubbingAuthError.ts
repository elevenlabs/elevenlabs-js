import * as core from '../../core';
import {
  DubbingAuthErrorMessageType,
  dubbingAuthErrorMessageType,
} from './DubbingAuthErrorMessageType';

export interface DubbingAuthError {
  messageType: 'auth_error';
  error: string;
}
/**
 * zurg schema for the DubbingAuthError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingAuthError: core.serialization.Schema<any, DubbingAuthError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingAuthError>;
export const dubbingAuthErrorResponse = dubbingAuthError;
export const dubbingAuthErrorRequest = dubbingAuthError;
