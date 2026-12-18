import * as core from '../../core';
import { WorkingHours, workingHours } from './WorkingHours';
import {
  ReceptionLocationDeactivationReason,
  receptionLocationDeactivationReason,
} from './ReceptionLocationDeactivationReason';
import { StrippedStr } from './StrippedStr';

/**
 * A business location.
 */
export interface ReceptionLocationResponse {
  name: StrippedStr;
  address?: StrippedStr;
  notes?: StrippedStr;
  operatingHours?: WorkingHours;
  customerFacingName?: StrippedStr;
  /** Maximum number of appointments that may overlap at this location at a single instant. Only enforced while the booking page setting concurrent_limit_enabled is on. */
  maxConcurrentAppointments?: number;
  /** The location's ID. */
  id: string;
  /** Unix timestamp when this location was deactivated. None when active. */
  deactivatedAtUnix?: number;
  /** Why this location was deactivated. None when active. */
  deactivationReason?: ReceptionLocationDeactivationReason;
  /** Whether the location is active. Inactive locations take no bookings. */
  isActive?: boolean;
}
/**
 * zurg schema for the ReceptionLocationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionLocationResponse: core.serialization.Schema<any, ReceptionLocationResponse> =
  core.serialization.object({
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
    id: core.serialization.string(),
    deactivatedAtUnix: core.serialization.property(
      'deactivated_at_unix',
      core.serialization.number().optional(),
    ),
    deactivationReason: core.serialization.property(
      'deactivation_reason',
      core.serialization.lazy(() => receptionLocationDeactivationReason).optional(),
    ),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
  });
export const receptionLocationResponseResponse = receptionLocationResponse;
export const receptionLocationResponseRequest = receptionLocationResponse;
