import * as core from '../../core';
import {
  SubtitlingTranslationErrorMessageType,
  subtitlingTranslationErrorMessageType,
} from './SubtitlingTranslationErrorMessageType';

export interface SubtitlingTranslationError {
  messageType: 'translation_error';
  error: string;
}
/**
 * zurg schema for the SubtitlingTranslationError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingTranslationError: core.serialization.Schema<
  any,
  SubtitlingTranslationError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingTranslationError>;
export const subtitlingTranslationErrorResponse = subtitlingTranslationError;
export const subtitlingTranslationErrorRequest = subtitlingTranslationError;
