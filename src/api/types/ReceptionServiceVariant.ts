import * as core from '../../core';

/**
 * A variant of a service identified by its duration, with optional price override.
 */
export interface ReceptionServiceVariant {
  /** Stable ID of this option; keep it when editing so bookings and promotions still match. */
  id?: string;
  /** How long this option takes, in minutes. */
  durationMinutes: number;
  /** Price of this option in the workspace's currency; null means no listed price. */
  price?: number;
  /** Whether customers can book this option. */
  isActive?: boolean;
}
/**
 * zurg schema for the ReceptionServiceVariant model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionServiceVariant: core.serialization.Schema<any, ReceptionServiceVariant> =
  core.serialization.object({
    id: core.serialization.string().optional(),
    durationMinutes: core.serialization.property('duration_minutes', core.serialization.number()),
    price: core.serialization.number().optional(),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
  });
export const receptionServiceVariantResponse = receptionServiceVariant;
export const receptionServiceVariantRequest = receptionServiceVariant;
