import * as core from '../../core';

export interface UpdateOrderRequest {
  /** The new name for the order. */
  name: string;
}
/**
 * zurg schema for the UpdateOrderRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateOrderRequest: core.serialization.Schema<any, UpdateOrderRequest> =
  core.serialization.object({
    name: core.serialization.string(),
  });
export const updateOrderRequestResponse = updateOrderRequest;
export const updateOrderRequestRequest = updateOrderRequest;
