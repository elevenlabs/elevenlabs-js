import * as core from '../../core';
import {
  DubbingTranslationErrorMessageType,
  dubbingTranslationErrorMessageType,
} from './DubbingTranslationErrorMessageType';

export interface DubbingTranslationError {
  messageType: 'translation_error';
  error: string;
}
/**
 * zurg schema for the DubbingTranslationError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranslationError: core.serialization.Schema<any, DubbingTranslationError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingTranslationError>;
export const dubbingTranslationErrorResponse = dubbingTranslationError;
export const dubbingTranslationErrorRequest = dubbingTranslationError;
