import * as core from '../../core';

export const ScribeQueueOverflowErrorMessageType = {
  QueueOverflow: 'queue_overflow',
} as const;

export type ScribeQueueOverflowErrorMessageType =
  (typeof ScribeQueueOverflowErrorMessageType)[keyof typeof ScribeQueueOverflowErrorMessageType];

export const scribeQueueOverflowErrorMessageType: core.serialization.Schema<
  any,
  ScribeQueueOverflowErrorMessageType
> = core.serialization.stringLiteral('queue_overflow');
