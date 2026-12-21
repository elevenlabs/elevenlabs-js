import * as core from '../../core';
import {
  DubbingAudioOutputErrorMessageType,
  dubbingAudioOutputErrorMessageType,
} from './DubbingAudioOutputErrorMessageType';

export interface DubbingAudioOutputError {
  messageType: 'audio_output_error';
  error: string;
}
/**
 * zurg schema for the DubbingAudioOutputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingAudioOutputError: core.serialization.Schema<any, DubbingAudioOutputError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingAudioOutputError>;
export const dubbingAudioOutputErrorResponse = dubbingAudioOutputError;
export const dubbingAudioOutputErrorRequest = dubbingAudioOutputError;
