import * as core from '../../../../../../core';
import {
  ReceptionGroupMembership,
  receptionGroupMembership,
} from '../../../../../types/ReceptionGroupMembership';
import { WorkingHours, workingHours } from '../../../../../types/WorkingHours';
import { StrippedStr } from '../../../../../types/StrippedStr';
import { PhoneNumberOptional } from '../../../../../types/PhoneNumberOptional';
import { ReceptionUpdateStaffRequestPatch } from '../client/requests/ReceptionUpdateStaffRequestPatch';

export type { ReceptionUpdateStaffRequestPatch };
/**
 * zurg schema for the ReceptionUpdateStaffRequestPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateStaffRequestPatch = core.serialization.object({
  groups: core.serialization
    .list(core.serialization.lazy(() => receptionGroupMembership))
    .optional(),
  ungroupedRank: core.serialization.property(
    'ungrouped_rank',
    core.serialization.number().optional(),
  ),
  name: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
  email: core.serialization.string().optional(),
  phone: core.serialization.string().optional(),
  smsNotificationsOptedIn: core.serialization.property(
    'sms_notifications_opted_in',
    core.serialization.boolean().optional(),
  ),
  photoUrl: core.serialization.property('photo_url', core.serialization.string().optional()),
  locationId: core.serialization.property('location_id', core.serialization.string().optional()),
  workingHours: core.serialization.property(
    'working_hours',
    core.serialization.lazy(() => workingHours).optional(),
  ),
  displayOnBookingPage: core.serialization.property(
    'display_on_booking_page',
    core.serialization.boolean().optional(),
  ),
  customerFacingName: core.serialization.property(
    'customer_facing_name',
    core.serialization.string().optional(),
  ),
});
export const receptionUpdateStaffRequestPatchResponse = receptionUpdateStaffRequestPatch;
export const receptionUpdateStaffRequestPatchRequest = receptionUpdateStaffRequestPatch;
