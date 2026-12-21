import * as core from '../../core';
import { OrderState, orderState } from './OrderState';
import { OrderItemInfo, orderItemInfo } from './OrderItemInfo';
import { OrderId } from './OrderId';

export interface OrderResponse {
  orderId: OrderId;
  /** The display name of the order. */
  name: string;
  state: OrderState;
  /** The list of items in this order with their quotes. */
  items: OrderItemInfo[];
  /** The total price for all items in USD. Excluded from response until quotes are available. */
  totalAmountUsd?: number;
  /** Whether this is a sandbox order that auto-progresses without producer intervention. */
  sandbox?: boolean;
  /** The timestamp when the order was created. */
  createdAt: Date;
  /** The timestamp when the order was submitted, if applicable. */
  submittedAt?: Date;
  /** The timestamp when payment was received, if applicable. */
  paidAt?: Date;
  /** The timestamp when the order was accepted for production, if applicable. */
  acceptedAt?: Date;
  /** The timestamp when the order was completed, if applicable. */
  completedAt?: Date;
  /** The reason the order was cancelled, if applicable. */
  cancelReason?: string;
}
/**
 * zurg schema for the OrderResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orderResponse: core.serialization.Schema<any, OrderResponse> =
  core.serialization.object({
    orderId: core.serialization.property('order_id', core.serialization.string()),
    name: core.serialization.string(),
    state: core.serialization.lazy(() => orderState),
    items: core.serialization.list(core.serialization.lazy(() => orderItemInfo)),
    totalAmountUsd: core.serialization.property(
      'total_amount_usd',
      core.serialization.number().optional(),
    ),
    sandbox: core.serialization.boolean().optional(),
    createdAt: core.serialization.property('created_at', core.serialization.date()),
    submittedAt: core.serialization.property('submitted_at', core.serialization.date().optional()),
    paidAt: core.serialization.property('paid_at', core.serialization.date().optional()),
    acceptedAt: core.serialization.property('accepted_at', core.serialization.date().optional()),
    completedAt: core.serialization.property('completed_at', core.serialization.date().optional()),
    cancelReason: core.serialization.property(
      'cancel_reason',
      core.serialization.string().optional(),
    ),
  });
export const orderResponseResponse = orderResponse;
export const orderResponseRequest = orderResponse;
