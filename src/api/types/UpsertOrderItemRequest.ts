import * as core from '../../core';
import { OrderItemRequestInput, orderItemRequestInput } from './OrderItemRequestInput';
import { ItemId } from './ItemId';

export interface UpsertOrderItemRequest {
  item: OrderItemRequestInput;
  /** The ID of an existing item to update. Omit to create a new item. */
  itemId?: ItemId;
}
/**
 * zurg schema for the UpsertOrderItemRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const upsertOrderItemRequest: core.serialization.Schema<any, UpsertOrderItemRequest> =
  core.serialization.object({
    item: core.serialization.lazy(() => orderItemRequestInput),
    itemId: core.serialization.property('item_id', core.serialization.string().optional()),
  });
export const upsertOrderItemRequestResponse = upsertOrderItemRequest;
export const upsertOrderItemRequestRequest = upsertOrderItemRequest;
