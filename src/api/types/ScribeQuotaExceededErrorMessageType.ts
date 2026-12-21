import * as core from '../../core';

export const ScribeQuotaExceededErrorMessageType = {
  QuotaExceeded: 'quota_exceeded',
} as const;

export type ScribeQuotaExceededErrorMessageType =
  (typeof ScribeQuotaExceededErrorMessageType)[keyof typeof ScribeQuotaExceededErrorMessageType];

export const scribeQuotaExceededErrorMessageType: core.serialization.Schema<
  any,
  ScribeQuotaExceededErrorMessageType
> = core.serialization.stringLiteral('quota_exceeded');
