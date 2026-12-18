import * as core from '../../../../core';

export const BodyTextToSpeechFullApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToSpeechFullApplyTextNormalization =
  (typeof BodyTextToSpeechFullApplyTextNormalization)[keyof typeof BodyTextToSpeechFullApplyTextNormalization];

export const bodyTextToSpeechFullApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToSpeechFullApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
