import * as core from '../../core';

export const ScribeThrottledErrorMessageType = {
  CommitThrottled: 'commit_throttled',
} as const;

export type ScribeThrottledErrorMessageType =
  (typeof ScribeThrottledErrorMessageType)[keyof typeof ScribeThrottledErrorMessageType];

export const scribeThrottledErrorMessageType: core.serialization.Schema<
  any,
  ScribeThrottledErrorMessageType
> = core.serialization.stringLiteral('commit_throttled');
