import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { textToDialogueRealtimeApplyTextNormalization } from '../../../../api/resources/v1TextToDialogueStreamInput/types/TextToDialogueRealtimeApplyTextNormalization';

export const TextToDialogueRealtimeApplyTextNormalization: core.serialization.Schema<
  TextToDialogueRealtimeApplyTextNormalization.Raw,
  ElevenLabs.textToDialogue.TextToDialogueRealtimeApplyTextNormalization
> = textToDialogueRealtimeApplyTextNormalization;

export declare namespace TextToDialogueRealtimeApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off' | 'apply_english';
}
