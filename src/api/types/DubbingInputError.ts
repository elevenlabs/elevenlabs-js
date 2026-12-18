import * as core from '../../core';
import {
  DubbingInputErrorMessageType,
  dubbingInputErrorMessageType,
} from './DubbingInputErrorMessageType';

export interface DubbingInputError {
  messageType: 'input_error';
  error: string;
}
/**
 * zurg schema for the DubbingInputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingInputError: core.serialization.Schema<any, DubbingInputError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingInputError>;
export const dubbingInputErrorResponse = dubbingInputError;
export const dubbingInputErrorRequest = dubbingInputError;
