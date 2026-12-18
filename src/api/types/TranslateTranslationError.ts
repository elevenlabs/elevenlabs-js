import * as core from '../../core';
import {
  TranslateTranslationErrorMessageType,
  translateTranslationErrorMessageType,
} from './TranslateTranslationErrorMessageType';

export interface TranslateTranslationError {
  messageType: 'translation_error';
  error: string;
}
/**
 * zurg schema for the TranslateTranslationError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateTranslationError: core.serialization.Schema<any, TranslateTranslationError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateTranslationError>;
export const translateTranslationErrorResponse = translateTranslationError;
export const translateTranslationErrorRequest = translateTranslationError;
