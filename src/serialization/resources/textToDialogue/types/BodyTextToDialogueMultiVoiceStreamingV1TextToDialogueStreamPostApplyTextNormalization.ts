import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization } from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization';

export const BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization: core.serialization.Schema<
  BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization
> = bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization;

export declare namespace BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
