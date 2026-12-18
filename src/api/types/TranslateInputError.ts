import * as core from '../../core';
import {
  TranslateInputErrorMessageType,
  translateInputErrorMessageType,
} from './TranslateInputErrorMessageType';

export interface TranslateInputError {
  messageType: 'input_error';
  error: string;
}
/**
 * zurg schema for the TranslateInputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateInputError: core.serialization.Schema<any, TranslateInputError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateInputError>;
export const translateInputErrorResponse = translateInputError;
export const translateInputErrorRequest = translateInputError;
