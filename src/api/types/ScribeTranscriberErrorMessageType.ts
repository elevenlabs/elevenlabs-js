import * as core from '../../core';

export const ScribeTranscriberErrorMessageType = {
  TranscriberError: 'transcriber_error',
} as const;

export type ScribeTranscriberErrorMessageType =
  (typeof ScribeTranscriberErrorMessageType)[keyof typeof ScribeTranscriberErrorMessageType];

export const scribeTranscriberErrorMessageType: core.serialization.Schema<
  any,
  ScribeTranscriberErrorMessageType
> = core.serialization.stringLiteral('transcriber_error');
