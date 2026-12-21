import * as core from '../../core';
import { QuoteInfo, quoteInfo } from './QuoteInfo';
import { ItemId } from './ItemId';

export interface UpsertOrderItemResponse {
  itemId: ItemId;
  /** The quoted price for this item. */
  quote?: QuoteInfo;
}
/**
 * zurg schema for the UpsertOrderItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const upsertOrderItemResponse: core.serialization.Schema<any, UpsertOrderItemResponse> =
  core.serialization.object({
    itemId: core.serialization.property('item_id', core.serialization.string()),
    quote: core.serialization.lazy(() => quoteInfo).optional(),
  });
export const upsertOrderItemResponseResponse = upsertOrderItemResponse;
export const upsertOrderItemResponseRequest = upsertOrderItemResponse;
