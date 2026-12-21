import * as core from '../../core';

export interface QuoteInfo {
  /** The quoted price for this item in USD. Use the order's total_amount_usd for the combined order total. */
  amountUsd: number;
}
/**
 * zurg schema for the QuoteInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const quoteInfo: core.serialization.Schema<any, QuoteInfo> = core.serialization.object({
  amountUsd: core.serialization.property('amount_usd', core.serialization.number()),
});
export const quoteInfoResponse = quoteInfo;
export const quoteInfoRequest = quoteInfo;
