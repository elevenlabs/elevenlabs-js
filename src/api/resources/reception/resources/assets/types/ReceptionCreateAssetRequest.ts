import * as core from '../../../../../../core';
import {
  ReceptionGroupMembership,
  receptionGroupMembership,
} from '../../../../../types/ReceptionGroupMembership';
import { WorkingHours, workingHours } from '../../../../../types/WorkingHours';
import { StrippedStr } from '../../../../../types/StrippedStr';
import { ReceptionCreateAssetRequest } from '../client/requests/ReceptionCreateAssetRequest';

export type { ReceptionCreateAssetRequest };
/**
 * zurg schema for the ReceptionCreateAssetRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCreateAssetRequest = core.serialization.object({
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
});
export const receptionCreateAssetRequestResponse = receptionCreateAssetRequest;
export const receptionCreateAssetRequestRequest = receptionCreateAssetRequest;
