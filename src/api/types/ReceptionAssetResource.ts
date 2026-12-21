import * as core from '../../core';
import { ReceptionGroupMembership, receptionGroupMembership } from './ReceptionGroupMembership';
import { WorkingHours, workingHours } from './WorkingHours';
import { StrippedStr } from './StrippedStr';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * Represents a physical resource that can be booked (rooms, equipment, vehicles).
 */
export interface ReceptionAssetResource {
  /** Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group. */
  groups?: ReceptionGroupMembership[];
  /** Display position among items with no group; `null` sorts last. Change it with the reorder endpoint. */
  ungroupedRank?: number;
  name: StrippedStr;
  description?: StrippedStr;
  /** Whether the asset can be booked. Inactive assets keep their booking history. */
  isActive?: boolean;
  /** Custom availability hours for this asset. Null means follow the assigned location's operating_hours (requires location_id). */
  availableHours?: WorkingHours;
  /** URL of a photo of the asset. */
  photoUrl?: string;
  /** Location this asset belongs to; empty means available at all locations. */
  locationId?: string;
  customerFacingName?: StrippedStr;
  /** The asset's ID. */
  id: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** Unix timestamp (seconds since epoch) */
  updatedAtUnix?: UnixTimestamp;
}
/**
 * zurg schema for the ReceptionAssetResource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionAssetResource: core.serialization.Schema<any, ReceptionAssetResource> =
  core.serialization.object({
    groups: core.serialization
      .list(core.serialization.lazy(() => receptionGroupMembership))
      .optional(),
    ungroupedRank: core.serialization.property(
      'ungrouped_rank',
      core.serialization.number().optional(),
    ),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
    availableHours: core.serialization.property(
      'available_hours',
      core.serialization.lazy(() => workingHours).optional(),
    ),
    photoUrl: core.serialization.property('photo_url', core.serialization.string().optional()),
    locationId: core.serialization.property('location_id', core.serialization.string().optional()),
    customerFacingName: core.serialization.property(
      'customer_facing_name',
      core.serialization.string().optional(),
    ),
    id: core.serialization.string(),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property(
      'updated_at_unix',
      core.serialization.number().optional(),
    ),
  });
export const receptionAssetResourceResponse = receptionAssetResource;
export const receptionAssetResourceRequest = receptionAssetResource;
