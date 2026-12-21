import * as core from '../../../../core';

export const SpeechToSpeechRequestTargetAccent = {
  American: 'american',
  British: 'british',
  Australian: 'australian',
  Canadian: 'canadian',
  Indian: 'indian',
  Nigerian: 'nigerian',
  Scottish: 'scottish',
  SouthAfrican: 'south_african',
} as const;

export type SpeechToSpeechRequestTargetAccent =
  (typeof SpeechToSpeechRequestTargetAccent)[keyof typeof SpeechToSpeechRequestTargetAccent];

export const speechToSpeechRequestTargetAccent: core.serialization.Schema<
  any,
  SpeechToSpeechRequestTargetAccent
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
