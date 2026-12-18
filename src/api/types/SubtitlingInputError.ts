import * as core from '../../core';
import {
  SubtitlingInputErrorMessageType,
  subtitlingInputErrorMessageType,
} from './SubtitlingInputErrorMessageType';

export interface SubtitlingInputError {
  messageType: 'input_error';
  error: string;
}
/**
 * zurg schema for the SubtitlingInputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingInputError: core.serialization.Schema<any, SubtitlingInputError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SubtitlingInputError>;
export const subtitlingInputErrorResponse = subtitlingInputError;
export const subtitlingInputErrorRequest = subtitlingInputError;
