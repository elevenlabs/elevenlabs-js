import * as core from '../../core';
import { OrderState, orderState } from './OrderState';
import { OrderId } from './OrderId';

export interface OrderSummary {
  orderId: OrderId;
  /** The display name of the order. */
  name: string;
  state: OrderState;
  /** The total price for all items in USD. Excluded from response until quotes are available. */
  totalAmountUsd?: number;
  /** Whether this is a sandbox order that auto-progresses without producer intervention. */
  sandbox?: boolean;
  /** The timestamp when the order was submitted, if applicable. */
  submittedAt?: Date;
  /** The timestamp when the order was last modified, if applicable. */
  updatedAt?: Date;
  /** The reason the order was cancelled, if applicable. */
  cancelReason?: string;
}
/**
 * zurg schema for the OrderSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orderSummary: core.serialization.Schema<any, OrderSummary> = core.serialization.object(
  {
    orderId: core.serialization.property('order_id', core.serialization.string()),
    name: core.serialization.string(),
    state: core.serialization.lazy(() => orderState),
    totalAmountUsd: core.serialization.property(
      'total_amount_usd',
      core.serialization.number().optional(),
    ),
    sandbox: core.serialization.boolean().optional(),
    submittedAt: core.serialization.property('submitted_at', core.serialization.date().optional()),
    updatedAt: core.serialization.property('updated_at', core.serialization.date().optional()),
    cancelReason: core.serialization.property(
      'cancel_reason',
      core.serialization.string().optional(),
    ),
  },
);
export const orderSummaryResponse = orderSummary;
export const orderSummaryRequest = orderSummary;
