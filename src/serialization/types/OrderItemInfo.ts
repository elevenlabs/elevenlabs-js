import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orderItemInfoRequest, orderItemInfoResponse } from '../../api/types/OrderItemInfo';
import type { OrderItemRequestOutput } from './OrderItemRequestOutput';
import type { QuoteInfo } from './QuoteInfo';
import type { ItemId } from '../../api/types/ItemId';

export const OrderItemInfo: core.serialization.Schema<OrderItemInfo.Raw, ElevenLabs.OrderItemInfo> =
  orderItemInfoResponse;

export declare namespace OrderItemInfo {
  export interface Raw {
    item_id: ItemId;
    item: OrderItemRequestOutput.Raw;
    quote?: QuoteInfo.Raw | null;
  }
}
