import * as core from '../../core';
import { BulkRowStatus, bulkRowStatus } from './BulkRowStatus';
import { BulkOperationError, bulkOperationError } from './BulkOperationError';

export interface BulkOperationRowResponse {
  row: number;
  status: BulkRowStatus;
  workspaceId?: string;
  error?: BulkOperationError;
  result?: Record<string, unknown>;
}
/**
 * zurg schema for the BulkOperationRowResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bulkOperationRowResponse: core.serialization.Schema<any, BulkOperationRowResponse> =
  core.serialization.object({
    row: core.serialization.number(),
    status: core.serialization.lazy(() => bulkRowStatus),
    workspaceId: core.serialization.property(
      'workspace_id',
      core.serialization.string().optional(),
    ),
    error: core.serialization.lazy(() => bulkOperationError).optional(),
    result: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
  });
export const bulkOperationRowResponseResponse = bulkOperationRowResponse;
export const bulkOperationRowResponseRequest = bulkOperationRowResponse;
