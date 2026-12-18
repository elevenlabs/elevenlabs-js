import * as core from '../../core';

export const BulkRowStatus = {
  Pending: 'pending',
  Running: 'running',
  Succeeded: 'succeeded',
  Failed: 'failed',
} as const;

export type BulkRowStatus = (typeof BulkRowStatus)[keyof typeof BulkRowStatus];

export const bulkRowStatus: core.serialization.Schema<any, BulkRowStatus> =
  core.serialization.enum_(['pending', 'running', 'succeeded', 'failed']);
