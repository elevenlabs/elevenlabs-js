import * as core from '../../core';

export const BulkOperationStatus = {
  Pending: 'pending',
  Running: 'running',
  Completed: 'completed',
  CompletedWithErrors: 'completed_with_errors',
  Failed: 'failed',
} as const;

export type BulkOperationStatus = (typeof BulkOperationStatus)[keyof typeof BulkOperationStatus];

export const bulkOperationStatus: core.serialization.Schema<any, BulkOperationStatus> =
  core.serialization.enum_(['pending', 'running', 'completed', 'completed_with_errors', 'failed']);
