import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { textToDialogueMultiContextRealtimeApplyTextNormalization } from '../../../../api/resources/v1TextToDialogueMultiStreamInput/types/TextToDialogueMultiContextRealtimeApplyTextNormalization';

export const TextToDialogueMultiContextRealtimeApplyTextNormalization: core.serialization.Schema<
  TextToDialogueMultiContextRealtimeApplyTextNormalization.Raw,
  ElevenLabs.textToDialogueMultiContext.TextToDialogueMultiContextRealtimeApplyTextNormalization
> = textToDialogueMultiContextRealtimeApplyTextNormalization;

export declare namespace TextToDialogueMultiContextRealtimeApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off' | 'apply_english';
}
