import * as core from '../../../../core';

export const BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization =
  {
    Auto: 'auto',
    On: 'on',
    Off: 'off',
  } as const;

export type BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization =
  (typeof BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization)[keyof typeof BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization];

export const bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization: core.serialization.Schema<
  any,
  BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
