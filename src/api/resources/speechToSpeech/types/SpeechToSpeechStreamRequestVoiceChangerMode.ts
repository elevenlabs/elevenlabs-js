import * as core from '../../../../core';

export const SpeechToSpeechStreamRequestVoiceChangerMode = {
  Speech: 'speech',
  Singing: 'singing',
} as const;

export type SpeechToSpeechStreamRequestVoiceChangerMode =
  (typeof SpeechToSpeechStreamRequestVoiceChangerMode)[keyof typeof SpeechToSpeechStreamRequestVoiceChangerMode];

export const speechToSpeechStreamRequestVoiceChangerMode: core.serialization.Schema<
  any,
  SpeechToSpeechStreamRequestVoiceChangerMode
> = core.serialization.enum_(['speech', 'singing']);
