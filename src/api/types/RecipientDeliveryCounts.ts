import * as core from '../../core';

export interface RecipientDeliveryCounts {
  sent?: number;
  delivered?: number;
  read?: number;
  replied?: number;
  failed?: number;
}
/**
 * zurg schema for the RecipientDeliveryCounts model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const recipientDeliveryCounts: core.serialization.Schema<any, RecipientDeliveryCounts> =
  core.serialization.object({
    sent: core.serialization.number().optional(),
    delivered: core.serialization.number().optional(),
    read: core.serialization.number().optional(),
    replied: core.serialization.number().optional(),
    failed: core.serialization.number().optional(),
  });
export const recipientDeliveryCountsResponse = recipientDeliveryCounts;
export const recipientDeliveryCountsRequest = recipientDeliveryCounts;
