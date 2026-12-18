import {
  ReceptionGroupMembership,
  receptionGroupMembership,
} from '../../../../../../types/ReceptionGroupMembership';
import { StrippedStr } from '../../../../../../types/StrippedStr';
import { PhoneNumberOptional } from '../../../../../../types/PhoneNumberOptional';
import { WorkingHours, workingHours } from '../../../../../../types/WorkingHours';

export interface ReceptionUpdateStaffRequestPatch {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group. */
  groups?: ReceptionGroupMembership[];
  /** Display position among items with no group; `null` sorts last. Change it with the reorder endpoint. */
  ungroupedRank?: number;
  name?: StrippedStr;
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
}
