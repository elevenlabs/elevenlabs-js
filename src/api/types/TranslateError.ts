import * as core from '../../core';
import { TranslateErrorMessageType, translateErrorMessageType } from './TranslateErrorMessageType';

export interface TranslateError {
  messageType: 'error';
  error: string;
}
/**
 * zurg schema for the TranslateError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateError: core.serialization.Schema<any, TranslateError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateError>;
export const translateErrorResponse = translateError;
export const translateErrorRequest = translateError;
