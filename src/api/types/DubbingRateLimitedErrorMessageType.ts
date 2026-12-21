import * as core from '../../core';

export const DubbingRateLimitedErrorMessageType = {
  RateLimited: 'rate_limited',
} as const;

export type DubbingRateLimitedErrorMessageType =
  (typeof DubbingRateLimitedErrorMessageType)[keyof typeof DubbingRateLimitedErrorMessageType];

export const dubbingRateLimitedErrorMessageType: core.serialization.Schema<
  any,
  DubbingRateLimitedErrorMessageType
> = core.serialization.stringLiteral('rate_limited');
