import * as core from '../../core';
import { BulkOperationStatus, bulkOperationStatus } from './BulkOperationStatus';
import { BulkOperationError, bulkOperationError } from './BulkOperationError';
import { BulkOperationCounts, bulkOperationCounts } from './BulkOperationCounts';
import { BulkOperationRowResponse, bulkOperationRowResponse } from './BulkOperationRowResponse';

export interface BulkOperationResponse {
  batchId: string;
  operation: string;
  status: BulkOperationStatus;
  /** Why the whole batch failed, if it did. */
  error?: BulkOperationError;
  counts: BulkOperationCounts;
  createdAtUnix: number;
  updatedAtUnix: number;
  completedAtUnix?: number;
  rows: BulkOperationRowResponse[];
}
/**
 * zurg schema for the BulkOperationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bulkOperationResponse: core.serialization.Schema<any, BulkOperationResponse> =
  core.serialization.object({
    batchId: core.serialization.property('batch_id', core.serialization.string()),
    operation: core.serialization.string(),
    status: core.serialization.lazy(() => bulkOperationStatus),
    error: core.serialization.lazy(() => bulkOperationError).optional(),
    counts: core.serialization.lazy(() => bulkOperationCounts),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
    completedAtUnix: core.serialization.property(
      'completed_at_unix',
      core.serialization.number().optional(),
    ),
    rows: core.serialization.list(core.serialization.lazy(() => bulkOperationRowResponse)),
  });
export const bulkOperationResponseResponse = bulkOperationResponse;
export const bulkOperationResponseRequest = bulkOperationResponse;
