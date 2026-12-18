import * as core from '../../../../core';

export const SpeechToSpeechRequestVoiceChangerMode = {
  Speech: 'speech',
  Singing: 'singing',
} as const;

export type SpeechToSpeechRequestVoiceChangerMode =
  (typeof SpeechToSpeechRequestVoiceChangerMode)[keyof typeof SpeechToSpeechRequestVoiceChangerMode];

export const speechToSpeechRequestVoiceChangerMode: core.serialization.Schema<
  any,
  SpeechToSpeechRequestVoiceChangerMode
> = core.serialization.enum_(['speech', 'singing']);
