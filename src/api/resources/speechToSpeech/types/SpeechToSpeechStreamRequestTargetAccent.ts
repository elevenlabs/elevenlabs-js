import * as core from '../../../../core';

export const SpeechToSpeechStreamRequestTargetAccent = {
  American: 'american',
  British: 'british',
  Australian: 'australian',
  Canadian: 'canadian',
  Indian: 'indian',
  Nigerian: 'nigerian',
  Scottish: 'scottish',
  SouthAfrican: 'south_african',
} as const;

export type SpeechToSpeechStreamRequestTargetAccent =
  (typeof SpeechToSpeechStreamRequestTargetAccent)[keyof typeof SpeechToSpeechStreamRequestTargetAccent];

export const speechToSpeechStreamRequestTargetAccent: core.serialization.Schema<
  any,
  SpeechToSpeechStreamRequestTargetAccent
> = core.serialization.enum_([
  'american',
  'british',
  'australian',
  'canadian',
  'indian',
  'nigerian',
  'scottish',
  'south_african',
]);
