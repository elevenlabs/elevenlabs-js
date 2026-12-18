import * as core from '../../core';

export const DubbingAudioOutputErrorMessageType = {
  AudioOutputError: 'audio_output_error',
} as const;

export type DubbingAudioOutputErrorMessageType =
  (typeof DubbingAudioOutputErrorMessageType)[keyof typeof DubbingAudioOutputErrorMessageType];

export const dubbingAudioOutputErrorMessageType: core.serialization.Schema<
  any,
  DubbingAudioOutputErrorMessageType
> = core.serialization.stringLiteral('audio_output_error');
