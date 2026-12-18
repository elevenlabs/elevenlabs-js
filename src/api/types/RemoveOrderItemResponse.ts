import * as core from '../../core';

export interface RemoveOrderItemResponse {
  /** Whether the item was successfully removed. */
  success: boolean;
}
/**
 * zurg schema for the RemoveOrderItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const removeOrderItemResponse: core.serialization.Schema<any, RemoveOrderItemResponse> =
  core.serialization.object({
    success: core.serialization.boolean(),
  });
export const removeOrderItemResponseResponse = removeOrderItemResponse;
export const removeOrderItemResponseRequest = removeOrderItemResponse;
