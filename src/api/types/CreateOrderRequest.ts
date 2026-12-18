import * as core from '../../core';

export interface CreateOrderRequest {
  /** When true, creates a sandbox order that auto-progresses without producer intervention. */
  sandbox?: boolean;
}
/**
 * zurg schema for the CreateOrderRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createOrderRequest: core.serialization.Schema<any, CreateOrderRequest> =
  core.serialization.object({
    sandbox: core.serialization.boolean().optional(),
  });
export const createOrderRequestResponse = createOrderRequest;
export const createOrderRequestRequest = createOrderRequest;
