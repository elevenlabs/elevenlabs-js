import * as core from '../../../../../../core';
import { WorkingHours, workingHours } from '../../../../../types/WorkingHours';
import { StrippedStr } from '../../../../../types/StrippedStr';
import { ReceptionLocationRequestPatch } from '../client/requests/ReceptionLocationRequestPatch';

export type { ReceptionLocationRequestPatch };
/**
 * zurg schema for the ReceptionLocationRequestPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionLocationRequestPatch = core.serialization.object({
  name: core.serialization.string().optional(),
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
export const receptionLocationRequestPatchResponse = receptionLocationRequestPatch;
export const receptionLocationRequestPatchRequest = receptionLocationRequestPatch;
