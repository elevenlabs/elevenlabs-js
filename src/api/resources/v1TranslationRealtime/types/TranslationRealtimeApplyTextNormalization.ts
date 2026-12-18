import * as core from '../../../../core';

export const TranslationRealtimeApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
} as const;

export type TranslationRealtimeApplyTextNormalization =
  (typeof TranslationRealtimeApplyTextNormalization)[keyof typeof TranslationRealtimeApplyTextNormalization];

export const translationRealtimeApplyTextNormalization: core.serialization.Schema<
  any,
  TranslationRealtimeApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off']);
