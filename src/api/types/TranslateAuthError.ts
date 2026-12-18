import * as core from '../../core';
import {
  TranslateAuthErrorMessageType,
  translateAuthErrorMessageType,
} from './TranslateAuthErrorMessageType';

export interface TranslateAuthError {
  messageType: 'auth_error';
  error: string;
}
/**
 * zurg schema for the TranslateAuthError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateAuthError: core.serialization.Schema<any, TranslateAuthError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateAuthError>;
export const translateAuthErrorResponse = translateAuthError;
export const translateAuthErrorRequest = translateAuthError;
