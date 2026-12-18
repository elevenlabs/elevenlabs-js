import * as core from '../../../../core';

export const BodyTextToDialogueFullWithTimestampsApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToDialogueFullWithTimestampsApplyTextNormalization =
  (typeof BodyTextToDialogueFullWithTimestampsApplyTextNormalization)[keyof typeof BodyTextToDialogueFullWithTimestampsApplyTextNormalization];

export const bodyTextToDialogueFullWithTimestampsApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToDialogueFullWithTimestampsApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
