import * as core from '../../../../../../../../core';
import { ReceptionUpdateProductStockRequest } from '../client/requests/ReceptionUpdateProductStockRequest';

export type { ReceptionUpdateProductStockRequest };
/**
 * zurg schema for the ReceptionUpdateProductStockRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateProductStockRequest = core.serialization.object({
  locationId: core.serialization.property('location_id', core.serialization.string()),
  onHand: core.serialization.property('on_hand', core.serialization.number()),
  expectedOnHand: core.serialization.property('expected_on_hand', core.serialization.number()),
});
export const receptionUpdateProductStockRequestResponse = receptionUpdateProductStockRequest;
export const receptionUpdateProductStockRequestRequest = receptionUpdateProductStockRequest;
