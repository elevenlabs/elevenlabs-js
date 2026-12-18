import * as core from '../../core';
import { OrderItemRequestOutput, orderItemRequestOutput } from './OrderItemRequestOutput';
import { QuoteInfo, quoteInfo } from './QuoteInfo';
import { ItemId } from './ItemId';

export interface OrderItemInfo {
  itemId: ItemId;
  item: OrderItemRequestOutput;
  /** The quoted price for this item. */
  quote?: QuoteInfo;
}
/**
 * zurg schema for the OrderItemInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orderItemInfo: core.serialization.Schema<any, OrderItemInfo> =
  core.serialization.object({
    itemId: core.serialization.property('item_id', core.serialization.string()),
    item: core.serialization.lazy(() => orderItemRequestOutput),
    quote: core.serialization.lazy(() => quoteInfo).optional(),
  });
export const orderItemInfoResponse = orderItemInfo;
export const orderItemInfoRequest = orderItemInfo;
