import * as core from '../../core';
import { OrderSummary, orderSummary } from './OrderSummary';

export interface ListOrdersResponse {
  /** The list of orders matching the query. */
  orders: OrderSummary[];
}
/**
 * zurg schema for the ListOrdersResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listOrdersResponse: core.serialization.Schema<any, ListOrdersResponse> =
  core.serialization.object({
    orders: core.serialization.list(core.serialization.lazy(() => orderSummary)),
  });
export const listOrdersResponseResponse = listOrdersResponse;
export const listOrdersResponseRequest = listOrdersResponse;
