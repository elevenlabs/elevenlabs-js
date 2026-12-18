import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orderResponseRequest, orderResponseResponse } from '../../api/types/OrderResponse';
import type { OrderItemInfo } from './OrderItemInfo';
import type { OrderState } from './OrderState';
import type { OrderId } from '../../api/types/OrderId';

export const OrderResponse: core.serialization.Schema<OrderResponse.Raw, ElevenLabs.OrderResponse> =
  orderResponseResponse;

export declare namespace OrderResponse {
  export interface Raw {
    order_id: OrderId;
    name: string;
    state: OrderState.Raw;
    items: OrderItemInfo.Raw[];
    total_amount_usd?: number | null;
    sandbox?: boolean | null;
    created_at: string;
    submitted_at?: string | null;
    paid_at?: string | null;
    accepted_at?: string | null;
    completed_at?: string | null;
    cancel_reason?: string | null;
  }
}
