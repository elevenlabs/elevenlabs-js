import * as core from '../../../../core';

export const TextToDialogueMultiContextRealtimeApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
  ApplyEnglish: 'apply_english',
} as const;

export type TextToDialogueMultiContextRealtimeApplyTextNormalization =
  (typeof TextToDialogueMultiContextRealtimeApplyTextNormalization)[keyof typeof TextToDialogueMultiContextRealtimeApplyTextNormalization];

export const textToDialogueMultiContextRealtimeApplyTextNormalization: core.serialization.Schema<
  any,
  TextToDialogueMultiContextRealtimeApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off', 'apply_english']);
