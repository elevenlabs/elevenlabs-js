import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization } from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization';

export const BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization: core.serialization.Schema<
  BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization
> = bodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization;

export declare namespace BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
