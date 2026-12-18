import * as core from '../../core';

export const SubtitlingInputErrorMessageType = {
  InputError: 'input_error',
} as const;

export type SubtitlingInputErrorMessageType =
  (typeof SubtitlingInputErrorMessageType)[keyof typeof SubtitlingInputErrorMessageType];

export const subtitlingInputErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingInputErrorMessageType
> = core.serialization.stringLiteral('input_error');
