import * as core from '../../core';

export const DubbingQueueOverflowErrorMessageType = {
  QueueOverflow: 'queue_overflow',
} as const;

export type DubbingQueueOverflowErrorMessageType =
  (typeof DubbingQueueOverflowErrorMessageType)[keyof typeof DubbingQueueOverflowErrorMessageType];

export const dubbingQueueOverflowErrorMessageType: core.serialization.Schema<
  any,
  DubbingQueueOverflowErrorMessageType
> = core.serialization.stringLiteral('queue_overflow');
