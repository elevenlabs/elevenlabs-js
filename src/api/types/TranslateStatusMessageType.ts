import * as core from '../../core';

export const TranslateStatusMessageType = {
  Status: 'status',
} as const;

export type TranslateStatusMessageType =
  (typeof TranslateStatusMessageType)[keyof typeof TranslateStatusMessageType];

export const translateStatusMessageType: core.serialization.Schema<
  any,
  TranslateStatusMessageType
> = core.serialization.stringLiteral('status');
