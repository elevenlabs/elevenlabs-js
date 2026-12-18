import * as core from '../../core';
import { BulkOperationSummary, bulkOperationSummary } from './BulkOperationSummary';

export interface BulkOperationsResponse {
  bulkOperations: BulkOperationSummary[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the BulkOperationsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bulkOperationsResponse: core.serialization.Schema<any, BulkOperationsResponse> =
  core.serialization.object({
    bulkOperations: core.serialization.property(
      'bulk_operations',
      core.serialization.list(core.serialization.lazy(() => bulkOperationSummary)),
    ),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  });
export const bulkOperationsResponseResponse = bulkOperationsResponse;
export const bulkOperationsResponseRequest = bulkOperationsResponse;
