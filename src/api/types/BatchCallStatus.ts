import * as core from '../../core';

export const BatchCallStatus = {
  Pending: 'pending',
  InProgress: 'in_progress',
  Completed: 'completed',
  Failed: 'failed',
  Cancelled: 'cancelled',
} as const;

export type BatchCallStatus = (typeof BatchCallStatus)[keyof typeof BatchCallStatus];

export const batchCallStatus: core.serialization.Schema<any, BatchCallStatus> =
  core.serialization.enum_(['pending', 'in_progress', 'completed', 'failed', 'cancelled']);
