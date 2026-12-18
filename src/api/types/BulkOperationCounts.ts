import * as core from '../../core';

export interface BulkOperationCounts {
  total: number;
  succeeded: number;
  failed: number;
  pending: number;
}
/**
 * zurg schema for the BulkOperationCounts model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bulkOperationCounts: core.serialization.Schema<any, BulkOperationCounts> =
  core.serialization.object({
    total: core.serialization.number(),
    succeeded: core.serialization.number(),
    failed: core.serialization.number(),
    pending: core.serialization.number(),
  });
export const bulkOperationCountsResponse = bulkOperationCounts;
export const bulkOperationCountsRequest = bulkOperationCounts;
