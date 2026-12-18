import * as core from '../../core';

export const SpeechEngineErrorType = {
  Error: 'error',
} as const;

export type SpeechEngineErrorType =
  (typeof SpeechEngineErrorType)[keyof typeof SpeechEngineErrorType];

export const speechEngineErrorType: core.serialization.Schema<any, SpeechEngineErrorType> =
  core.serialization.stringLiteral('error');
