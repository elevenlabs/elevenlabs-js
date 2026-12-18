import * as core from '../../core';

export const SubtitlingQueueOverflowErrorMessageType = {
  QueueOverflow: 'queue_overflow',
} as const;

export type SubtitlingQueueOverflowErrorMessageType =
  (typeof SubtitlingQueueOverflowErrorMessageType)[keyof typeof SubtitlingQueueOverflowErrorMessageType];

export const subtitlingQueueOverflowErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingQueueOverflowErrorMessageType
> = core.serialization.stringLiteral('queue_overflow');
