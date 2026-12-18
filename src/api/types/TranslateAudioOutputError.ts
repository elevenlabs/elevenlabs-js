import * as core from '../../core';
import {
  TranslateAudioOutputErrorMessageType,
  translateAudioOutputErrorMessageType,
} from './TranslateAudioOutputErrorMessageType';

export interface TranslateAudioOutputError {
  messageType: 'audio_output_error';
  error: string;
}
/**
 * zurg schema for the TranslateAudioOutputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateAudioOutputError: core.serialization.Schema<any, TranslateAudioOutputError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateAudioOutputError>;
export const translateAudioOutputErrorResponse = translateAudioOutputError;
export const translateAudioOutputErrorRequest = translateAudioOutputError;
