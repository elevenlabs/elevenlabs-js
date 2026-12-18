import * as core from '../../core';

export const TranslateRateLimitedErrorMessageType = {
  RateLimited: 'rate_limited',
} as const;

export type TranslateRateLimitedErrorMessageType =
  (typeof TranslateRateLimitedErrorMessageType)[keyof typeof TranslateRateLimitedErrorMessageType];

export const translateRateLimitedErrorMessageType: core.serialization.Schema<
  any,
  TranslateRateLimitedErrorMessageType
> = core.serialization.stringLiteral('rate_limited');
