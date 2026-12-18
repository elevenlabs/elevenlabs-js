import * as core from '../../core';
import { ReceptionService, receptionService } from './ReceptionService';

export interface ReceptionServiceUpdateResponse {
  /** The updated service, or null when the update was held back because it reprices existing bookings. */
  service?: ReceptionService;
  /** True when the update changes the price of upcoming bookings and was not saved; send it again to the confirm-update endpoint to apply it. */
  hasAffectedEvents: boolean;
}
/**
 * zurg schema for the ReceptionServiceUpdateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionServiceUpdateResponse: core.serialization.Schema<
  any,
  ReceptionServiceUpdateResponse
> = core.serialization.object({
  service: core.serialization.lazy(() => receptionService).optional(),
  hasAffectedEvents: core.serialization.property(
    'has_affected_events',
    core.serialization.boolean(),
  ),
});
export const receptionServiceUpdateResponseResponse = receptionServiceUpdateResponse;
export const receptionServiceUpdateResponseRequest = receptionServiceUpdateResponse;
