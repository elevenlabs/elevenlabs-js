import * as core from '../../../../core';

export const BodyTextToDialogueStreamWithTimestampsApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToDialogueStreamWithTimestampsApplyTextNormalization =
  (typeof BodyTextToDialogueStreamWithTimestampsApplyTextNormalization)[keyof typeof BodyTextToDialogueStreamWithTimestampsApplyTextNormalization];

export const bodyTextToDialogueStreamWithTimestampsApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToDialogueStreamWithTimestampsApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
