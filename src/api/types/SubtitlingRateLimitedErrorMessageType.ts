import * as core from '../../core';

export const SubtitlingRateLimitedErrorMessageType = {
  RateLimited: 'rate_limited',
} as const;

export type SubtitlingRateLimitedErrorMessageType =
  (typeof SubtitlingRateLimitedErrorMessageType)[keyof typeof SubtitlingRateLimitedErrorMessageType];

export const subtitlingRateLimitedErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingRateLimitedErrorMessageType
> = core.serialization.stringLiteral('rate_limited');
