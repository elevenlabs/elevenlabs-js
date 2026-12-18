import * as core from '../../core';

export const TranslateQuotaExceededErrorMessageType = {
  QuotaExceeded: 'quota_exceeded',
} as const;

export type TranslateQuotaExceededErrorMessageType =
  (typeof TranslateQuotaExceededErrorMessageType)[keyof typeof TranslateQuotaExceededErrorMessageType];

export const translateQuotaExceededErrorMessageType: core.serialization.Schema<
  any,
  TranslateQuotaExceededErrorMessageType
> = core.serialization.stringLiteral('quota_exceeded');
