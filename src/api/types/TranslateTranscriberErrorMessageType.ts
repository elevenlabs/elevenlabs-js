import * as core from '../../core';

export const TranslateTranscriberErrorMessageType = {
  TranscriberError: 'transcriber_error',
} as const;

export type TranslateTranscriberErrorMessageType =
  (typeof TranslateTranscriberErrorMessageType)[keyof typeof TranslateTranscriberErrorMessageType];

export const translateTranscriberErrorMessageType: core.serialization.Schema<
  any,
  TranslateTranscriberErrorMessageType
> = core.serialization.stringLiteral('transcriber_error');
