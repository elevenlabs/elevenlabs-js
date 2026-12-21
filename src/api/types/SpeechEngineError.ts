import * as core from '../../core';
import { SpeechEngineErrorType, speechEngineErrorType } from './SpeechEngineErrorType';

export interface SpeechEngineError {
  type: 'error';
  /** Human-readable description of the error. */
  message: string;
}
/**
 * zurg schema for the SpeechEngineError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineError: core.serialization.Schema<any, SpeechEngineError> =
  core.serialization.object({
    message: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SpeechEngineError>;
export const speechEngineErrorResponse = speechEngineError;
export const speechEngineErrorRequest = speechEngineError;
