import * as core from '../../../../core';

export const TextToSpeechRealtimeApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type TextToSpeechRealtimeApplyTextNormalization =
  (typeof TextToSpeechRealtimeApplyTextNormalization)[keyof typeof TextToSpeechRealtimeApplyTextNormalization];

export const textToSpeechRealtimeApplyTextNormalization: core.serialization.Schema<
  any,
  TextToSpeechRealtimeApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
