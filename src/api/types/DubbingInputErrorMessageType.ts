import * as core from '../../core';

export const DubbingInputErrorMessageType = {
  InputError: 'input_error',
} as const;

export type DubbingInputErrorMessageType =
  (typeof DubbingInputErrorMessageType)[keyof typeof DubbingInputErrorMessageType];

export const dubbingInputErrorMessageType: core.serialization.Schema<
  any,
  DubbingInputErrorMessageType
> = core.serialization.stringLiteral('input_error');
