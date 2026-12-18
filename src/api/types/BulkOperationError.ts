import * as core from '../../core';

export interface BulkOperationError {
  code: string;
  message: string;
}
/**
 * zurg schema for the BulkOperationError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bulkOperationError: core.serialization.Schema<any, BulkOperationError> =
  core.serialization.object({
    code: core.serialization.string(),
    message: core.serialization.string(),
  });
export const bulkOperationErrorResponse = bulkOperationError;
export const bulkOperationErrorRequest = bulkOperationError;
