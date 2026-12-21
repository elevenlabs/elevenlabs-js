import * as core from '../../../../core';

export const BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization =
  (typeof BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization)[keyof typeof BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization];

export const bodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
