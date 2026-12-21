import * as core from '../../core';

export const TranslateErrorMessageType = {
  Error: 'error',
} as const;

export type TranslateErrorMessageType =
  (typeof TranslateErrorMessageType)[keyof typeof TranslateErrorMessageType];

export const translateErrorMessageType: core.serialization.Schema<any, TranslateErrorMessageType> =
  core.serialization.stringLiteral('error');
