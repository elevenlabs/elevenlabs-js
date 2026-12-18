import * as core from '../../core';
import {
  SubtitlingTranscriberErrorMessageType,
  subtitlingTranscriberErrorMessageType,
} from './SubtitlingTranscriberErrorMessageType';

export interface SubtitlingTranscriberError {
  messageType: 'transcriber_error';
  error: string;
}
/**
 * zurg schema for the SubtitlingTranscriberError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingTranscriberError: core.serialization.Schema<
  any,
  SubtitlingTranscriberError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingTranscriberError>;
export const subtitlingTranscriberErrorResponse = subtitlingTranscriberError;
export const subtitlingTranscriberErrorRequest = subtitlingTranscriberError;
