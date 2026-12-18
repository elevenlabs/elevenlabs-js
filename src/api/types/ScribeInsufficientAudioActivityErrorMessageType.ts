import * as core from '../../core';

export const ScribeInsufficientAudioActivityErrorMessageType = {
  InsufficientAudioActivity: 'insufficient_audio_activity',
} as const;

export type ScribeInsufficientAudioActivityErrorMessageType =
  (typeof ScribeInsufficientAudioActivityErrorMessageType)[keyof typeof ScribeInsufficientAudioActivityErrorMessageType];

export const scribeInsufficientAudioActivityErrorMessageType: core.serialization.Schema<
  any,
  ScribeInsufficientAudioActivityErrorMessageType
> = core.serialization.stringLiteral('insufficient_audio_activity');
