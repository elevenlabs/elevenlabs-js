import * as core from '../../../../core';

export const BodyTextToSpeechStreamWithTimestampsApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToSpeechStreamWithTimestampsApplyTextNormalization =
  (typeof BodyTextToSpeechStreamWithTimestampsApplyTextNormalization)[keyof typeof BodyTextToSpeechStreamWithTimestampsApplyTextNormalization];

export const bodyTextToSpeechStreamWithTimestampsApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToSpeechStreamWithTimestampsApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
