import * as core from '../../core';
import { ReceptionGroupMembership, receptionGroupMembership } from './ReceptionGroupMembership';
import { WorkingHours, workingHours } from './WorkingHours';
import { StrippedStr } from './StrippedStr';
import { PhoneNumberOptional } from './PhoneNumberOptional';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * Represents a staff member who can provide services.
 */
export interface ReceptionStaffResource {
  /** Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group. */
  groups?: ReceptionGroupMembership[];
  /** Display position among items with no group; `null` sorts last. Change it with the reorder endpoint. */
  ungroupedRank?: number;
  name: StrippedStr;
  description?: StrippedStr;
  /** Whether the staff member can be booked. Inactive staff keep their booking history. */
  isActive?: boolean;
  /** Email address of the staff member. */
  email?: string;
  phone?: PhoneNumberOptional;
  /** Whether this staff member currently receives SMS booking notifications. Defaults to opted out — a staff member must be explicitly opted in; flipped to False automatically when they reply STOP to the workspace number. */
  smsNotificationsOptedIn?: boolean;
  /** URL of a photo of the staff member. */
  photoUrl?: string;
  /** Location this staff member is assigned to; empty means available at all locations. */
  locationId?: string;
  /** Custom working hours for this staff member. Null means follow the assigned location's operating_hours (requires location_id). */
  workingHours?: WorkingHours;
  /** Whether customers can see and pick this staff member by name on the booking page. False keeps them bookable, just not shown by name. */
  displayOnBookingPage?: boolean;
  customerFacingName?: StrippedStr;
  /** The staff member's ID. */
  id: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** Unix timestamp (seconds since epoch) */
  updatedAtUnix?: UnixTimestamp;
}
/**
 * zurg schema for the ReceptionStaffResource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionStaffResource: core.serialization.Schema<any, ReceptionStaffResource> =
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
export const receptionStaffResourceResponse = receptionStaffResource;
export const receptionStaffResourceRequest = receptionStaffResource;
