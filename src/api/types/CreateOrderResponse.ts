import * as core from '../../core';
import { OrderId } from './OrderId';

export interface CreateOrderResponse {
  orderId: OrderId;
  /** Whether this is a sandbox order. */
  sandbox?: boolean;
}
/**
 * zurg schema for the CreateOrderResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createOrderResponse: core.serialization.Schema<any, CreateOrderResponse> =
  core.serialization.object({
    orderId: core.serialization.property('order_id', core.serialization.string()),
    sandbox: core.serialization.boolean().optional(),
  });
export const createOrderResponseResponse = createOrderResponse;
export const createOrderResponseRequest = createOrderResponse;
