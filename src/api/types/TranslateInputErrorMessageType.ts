import * as core from '../../core';

export const TranslateInputErrorMessageType = {
  InputError: 'input_error',
} as const;

export type TranslateInputErrorMessageType =
  (typeof TranslateInputErrorMessageType)[keyof typeof TranslateInputErrorMessageType];

export const translateInputErrorMessageType: core.serialization.Schema<
  any,
  TranslateInputErrorMessageType
> = core.serialization.stringLiteral('input_error');
