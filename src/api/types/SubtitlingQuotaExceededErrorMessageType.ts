import * as core from '../../core';

export const SubtitlingQuotaExceededErrorMessageType = {
  QuotaExceeded: 'quota_exceeded',
} as const;

export type SubtitlingQuotaExceededErrorMessageType =
  (typeof SubtitlingQuotaExceededErrorMessageType)[keyof typeof SubtitlingQuotaExceededErrorMessageType];

export const subtitlingQuotaExceededErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingQuotaExceededErrorMessageType
> = core.serialization.stringLiteral('quota_exceeded');
