import * as core from '../../core';
import {
  TranslateTranscriberErrorMessageType,
  translateTranscriberErrorMessageType,
} from './TranslateTranscriberErrorMessageType';

export interface TranslateTranscriberError {
  messageType: 'transcriber_error';
  error: string;
}
/**
 * zurg schema for the TranslateTranscriberError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateTranscriberError: core.serialization.Schema<any, TranslateTranscriberError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateTranscriberError>;
export const translateTranscriberErrorResponse = translateTranscriberError;
export const translateTranscriberErrorRequest = translateTranscriberError;
