import * as core from '../../core';

export const SpeechToTextWordResponseModelType = {
  Word: 'word',
  Spacing: 'spacing',
  AudioEvent: 'audio_event',
} as const;

export type SpeechToTextWordResponseModelType =
  (typeof SpeechToTextWordResponseModelType)[keyof typeof SpeechToTextWordResponseModelType];

export const speechToTextWordResponseModelType: core.serialization.Schema<
  any,
  SpeechToTextWordResponseModelType
> = core.serialization.enum_(['word', 'spacing', 'audio_event']);
