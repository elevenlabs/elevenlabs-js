import * as core from '../../core';

export const ScribeInputErrorMessageType = {
  InputError: 'input_error',
} as const;

export type ScribeInputErrorMessageType =
  (typeof ScribeInputErrorMessageType)[keyof typeof ScribeInputErrorMessageType];

export const scribeInputErrorMessageType: core.serialization.Schema<
  any,
  ScribeInputErrorMessageType
> = core.serialization.stringLiteral('input_error');
