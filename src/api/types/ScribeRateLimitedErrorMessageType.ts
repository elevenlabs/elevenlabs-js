import * as core from '../../core';

export const ScribeRateLimitedErrorMessageType = {
  RateLimited: 'rate_limited',
} as const;

export type ScribeRateLimitedErrorMessageType =
  (typeof ScribeRateLimitedErrorMessageType)[keyof typeof ScribeRateLimitedErrorMessageType];

export const scribeRateLimitedErrorMessageType: core.serialization.Schema<
  any,
  ScribeRateLimitedErrorMessageType
> = core.serialization.stringLiteral('rate_limited');
