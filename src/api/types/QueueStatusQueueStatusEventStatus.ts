import * as core from '../../core';

export const QueueStatusQueueStatusEventStatus = {
  Waiting: 'waiting',
  Admitted: 'admitted',
  TimedOut: 'timed_out',
} as const;

export type QueueStatusQueueStatusEventStatus =
  (typeof QueueStatusQueueStatusEventStatus)[keyof typeof QueueStatusQueueStatusEventStatus];

export const queueStatusQueueStatusEventStatus: core.serialization.Schema<
  any,
  QueueStatusQueueStatusEventStatus
> = core.serialization.enum_(['waiting', 'admitted', 'timed_out']);
