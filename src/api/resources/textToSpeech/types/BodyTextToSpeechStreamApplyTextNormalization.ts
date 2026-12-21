import * as core from '../../../../core';

export const BodyTextToSpeechStreamApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToSpeechStreamApplyTextNormalization =
  (typeof BodyTextToSpeechStreamApplyTextNormalization)[keyof typeof BodyTextToSpeechStreamApplyTextNormalization];

export const bodyTextToSpeechStreamApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToSpeechStreamApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
