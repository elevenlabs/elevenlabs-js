import * as core from '../../core';
import { StrippedStr } from './StrippedStr';

/**
 * A standalone add-on that can be tacked onto a service or rental booking.

An add-on is a small, free-form extra (e.g. "Hot towel", "Valet parking")
that extends the parent booking's duration and total price without
creating a separate calendar event.
 */
export interface ReceptionAddOn {
  /** Stable identifier used by booking requests and calendar snapshots. Survives name/price edits, so rebooking and reporting stay consistent. */
  id?: string;
  name: StrippedStr;
  description?: StrippedStr;
  /** Minutes added to the parent booking when this add-on is selected. */
  addDurationMinutes?: number;
  /** Amount added to the parent booking's total when this add-on is selected. */
  addPrice?: number;
}
/**
 * zurg schema for the ReceptionAddOn model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionAddOn: core.serialization.Schema<any, ReceptionAddOn> =
  core.serialization.object({
    id: core.serialization.string().optional(),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    addDurationMinutes: core.serialization.property(
      'add_duration_minutes',
      core.serialization.number().optional(),
    ),
    addPrice: core.serialization.property('add_price', core.serialization.number().optional()),
  });
export const receptionAddOnResponse = receptionAddOn;
export const receptionAddOnRequest = receptionAddOn;
