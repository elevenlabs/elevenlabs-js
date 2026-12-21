import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orderSummaryRequest, orderSummaryResponse } from '../../api/types/OrderSummary';
import type { OrderState } from './OrderState';
import type { OrderId } from '../../api/types/OrderId';

export const OrderSummary: core.serialization.Schema<OrderSummary.Raw, ElevenLabs.OrderSummary> =
  orderSummaryResponse;

export declare namespace OrderSummary {
  export interface Raw {
    order_id: OrderId;
    name: string;
    state: OrderState.Raw;
    total_amount_usd?: number | null;
    sandbox?: boolean | null;
    submitted_at?: string | null;
    updated_at?: string | null;
    cancel_reason?: string | null;
  }
}
