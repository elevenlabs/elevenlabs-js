import * as core from '../../../../../../core';

export interface CreateBulkOperationRequest {
  /** Which bulk operation each row runs. */
  operation: string;
  /** Client-generated key for this batch. Submitting the same key and rows again returns the batch already started; the same key with other rows gets 400 `idempotency_key_reused`. */
  idempotencyKey: string;
  /** Every row is checked before any runs: one invalid row refuses the batch with a 400 listing each row's problem. */
  rows: Record<string, unknown>[];
}
/**
 * zurg schema for the CreateBulkOperationRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createBulkOperationRequest: core.serialization.Schema<
  any,
  CreateBulkOperationRequest
> = core.serialization.object({
  operation: core.serialization.string(),
  idempotencyKey: core.serialization.property('idempotency_key', core.serialization.string()),
  rows: core.serialization.list(
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  ),
});
export const createBulkOperationRequestResponse = createBulkOperationRequest;
export const createBulkOperationRequestRequest = createBulkOperationRequest;
