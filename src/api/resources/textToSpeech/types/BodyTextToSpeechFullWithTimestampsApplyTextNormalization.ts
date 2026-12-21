import * as core from '../../../../core';

export const BodyTextToSpeechFullWithTimestampsApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToSpeechFullWithTimestampsApplyTextNormalization =
  (typeof BodyTextToSpeechFullWithTimestampsApplyTextNormalization)[keyof typeof BodyTextToSpeechFullWithTimestampsApplyTextNormalization];

export const bodyTextToSpeechFullWithTimestampsApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToSpeechFullWithTimestampsApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
