import * as core from '../../../../core';

export const TextToDialogueRealtimeApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
  ApplyEnglish: 'apply_english',
} as const;

export type TextToDialogueRealtimeApplyTextNormalization =
  (typeof TextToDialogueRealtimeApplyTextNormalization)[keyof typeof TextToDialogueRealtimeApplyTextNormalization];

export const textToDialogueRealtimeApplyTextNormalization: core.serialization.Schema<
  any,
  TextToDialogueRealtimeApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off', 'apply_english']);
