import * as core from '../../core';

export const TranslateAudioOutputErrorMessageType = {
  AudioOutputError: 'audio_output_error',
} as const;

export type TranslateAudioOutputErrorMessageType =
  (typeof TranslateAudioOutputErrorMessageType)[keyof typeof TranslateAudioOutputErrorMessageType];

export const translateAudioOutputErrorMessageType: core.serialization.Schema<
  any,
  TranslateAudioOutputErrorMessageType
> = core.serialization.stringLiteral('audio_output_error');
