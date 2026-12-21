import * as core from '../../../../../../core';
import { WorkingHours, workingHours } from '../../../../../types/WorkingHours';
import { StrippedStr } from '../../../../../types/StrippedStr';
import { ReceptionLocationRequest } from '../client/requests/ReceptionLocationRequest';

/**
 * Request model for creating or updating a location.
 */
export type { ReceptionLocationRequest };
/**
 * zurg schema for the ReceptionLocationRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionLocationRequest = core.serialization.object({
  name: core.serialization.string(),
  address: core.serialization.string().optional(),
  notes: core.serialization.string().optional(),
  operatingHours: core.serialization.property(
    'operating_hours',
    core.serialization.lazy(() => workingHours).optional(),
  ),
  customerFacingName: core.serialization.property(
    'customer_facing_name',
    core.serialization.string().optional(),
  ),
  maxConcurrentAppointments: core.serialization.property(
    'max_concurrent_appointments',
    core.serialization.number().optional(),
  ),
  isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
});
export const receptionLocationRequestResponse = receptionLocationRequest;
export const receptionLocationRequestRequest = receptionLocationRequest;
