import * as core from '../../core';
import {
  DubbingTranscriberErrorMessageType,
  dubbingTranscriberErrorMessageType,
} from './DubbingTranscriberErrorMessageType';

export interface DubbingTranscriberError {
  messageType: 'transcriber_error';
  error: string;
}
/**
 * zurg schema for the DubbingTranscriberError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriberError: core.serialization.Schema<any, DubbingTranscriberError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingTranscriberError>;
export const dubbingTranscriberErrorResponse = dubbingTranscriberError;
export const dubbingTranscriberErrorRequest = dubbingTranscriberError;
