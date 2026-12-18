import * as core from '../../core';
import { OrderState, orderState } from './OrderState';
import { OrderId } from './OrderId';

export interface SubmitOrderResponse {
  orderId: OrderId;
  state: OrderState;
  /** The timestamp when the order was submitted. */
  submittedAt: Date;
}
/**
 * zurg schema for the SubmitOrderResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitOrderResponse: core.serialization.Schema<any, SubmitOrderResponse> =
  core.serialization.object({
    orderId: core.serialization.property('order_id', core.serialization.string()),
    state: core.serialization.lazy(() => orderState),
    submittedAt: core.serialization.property('submitted_at', core.serialization.date()),
  });
export const submitOrderResponseResponse = submitOrderResponse;
export const submitOrderResponseRequest = submitOrderResponse;
