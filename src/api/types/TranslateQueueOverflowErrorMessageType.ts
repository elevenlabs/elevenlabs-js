import * as core from '../../core';

export const TranslateQueueOverflowErrorMessageType = {
  QueueOverflow: 'queue_overflow',
} as const;

export type TranslateQueueOverflowErrorMessageType =
  (typeof TranslateQueueOverflowErrorMessageType)[keyof typeof TranslateQueueOverflowErrorMessageType];

export const translateQueueOverflowErrorMessageType: core.serialization.Schema<
  any,
  TranslateQueueOverflowErrorMessageType
> = core.serialization.stringLiteral('queue_overflow');
