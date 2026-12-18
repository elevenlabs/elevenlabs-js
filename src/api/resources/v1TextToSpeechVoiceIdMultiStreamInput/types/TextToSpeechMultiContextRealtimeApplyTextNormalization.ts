import * as core from '../../../../core';

export const TextToSpeechMultiContextRealtimeApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type TextToSpeechMultiContextRealtimeApplyTextNormalization =
  (typeof TextToSpeechMultiContextRealtimeApplyTextNormalization)[keyof typeof TextToSpeechMultiContextRealtimeApplyTextNormalization];

export const textToSpeechMultiContextRealtimeApplyTextNormalization: core.serialization.Schema<
  any,
  TextToSpeechMultiContextRealtimeApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
