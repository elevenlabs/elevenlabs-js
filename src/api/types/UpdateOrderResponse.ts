import * as core from '../../core';

export interface UpdateOrderResponse {
  /** The updated order name. */
  name: string;
}
/**
 * zurg schema for the UpdateOrderResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateOrderResponse: core.serialization.Schema<any, UpdateOrderResponse> =
  core.serialization.object({
    name: core.serialization.string(),
  });
export const updateOrderResponseResponse = updateOrderResponse;
export const updateOrderResponseRequest = updateOrderResponse;
