import * as core from '../../core';
import {
  SubtitlingErrorMessageType,
  subtitlingErrorMessageType,
} from './SubtitlingErrorMessageType';

export interface SubtitlingError {
  messageType: 'error';
  error: string;
}
/**
 * zurg schema for the SubtitlingError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingError: core.serialization.Schema<any, SubtitlingError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SubtitlingError>;
export const subtitlingErrorResponse = subtitlingError;
export const subtitlingErrorRequest = subtitlingError;
