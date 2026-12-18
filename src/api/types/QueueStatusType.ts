import * as core from '../../core';

export const QueueStatusType = {
  QueueStatus: 'queue_status',
} as const;

export type QueueStatusType = (typeof QueueStatusType)[keyof typeof QueueStatusType];

export const queueStatusType: core.serialization.Schema<any, QueueStatusType> =
  core.serialization.stringLiteral('queue_status');
