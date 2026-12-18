import * as core from '../../../../../../../../core';
import { ReceptionAdjustProductStockRequest } from '../client/requests/ReceptionAdjustProductStockRequest';

export type { ReceptionAdjustProductStockRequest };
/**
 * zurg schema for the ReceptionAdjustProductStockRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionAdjustProductStockRequest = core.serialization.object({
  locationId: core.serialization.property('location_id', core.serialization.string()),
  delta: core.serialization.number(),
});
export const receptionAdjustProductStockRequestResponse = receptionAdjustProductStockRequest;
export const receptionAdjustProductStockRequestRequest = receptionAdjustProductStockRequest;
