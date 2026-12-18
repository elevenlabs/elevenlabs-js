import * as core from '../../core';
import { PricingMode, pricingMode } from './PricingMode';
import { ReceptionIntakeQuestion, receptionIntakeQuestion } from './ReceptionIntakeQuestion';
import { ReceptionGroupMembership, receptionGroupMembership } from './ReceptionGroupMembership';
import { ReceptionServiceVariant, receptionServiceVariant } from './ReceptionServiceVariant';
import { ReceptionServiceKind, receptionServiceKind } from './ReceptionServiceKind';
import { ServiceLocationType, serviceLocationType } from './ServiceLocationType';
import { ReceptionAddOn, receptionAddOn } from './ReceptionAddOn';
import { ReceptionServicePromotion, receptionServicePromotion } from './ReceptionServicePromotion';
import { StrippedStr } from './StrippedStr';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * Represents a bookable service (e.g., haircut, massage, consultation).
 */
export interface ReceptionService {
  /** Whether a catalog item's price and duration are known up front.

- `fixed`: the catalog price and duration apply (the default).
- `quote`: neither is known until the owner has seen the job. The
  receptionist collects intake answers and files a quote request instead
  of booking a slot or taking an order. */
  pricingMode?: PricingMode;
  /** Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment). */
  intakeQuestions?: ReceptionIntakeQuestion[];
  /** Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group. */
  groups?: ReceptionGroupMembership[];
  /** Display position among items with no group; `null` sorts last. Change it with the reorder endpoint. */
  ungroupedRank?: number;
  name: StrippedStr;
  description?: StrippedStr;
  /** Bookable options for this service; `variants[0]` is the default. */
  variants: ReceptionServiceVariant[];
  /** What a service books.

- `classic`: a staff-delivered service (haircut, consultation, massage, ...).
- `rental`: an asset reservation (court, room, equipment).
- `group`: seats in a multi-participant session (class, workshop, tour). */
  kind?: ReceptionServiceKind;
  /** Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer. */
  bufferMinutes?: number;
  /** Where a classic service is delivered. */
  serviceLocation?: ServiceLocationType;
  /** Optional extras that can be added to a booking of this service. */
  addOns?: ReceptionAddOn[];
  /** Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking). */
  maxParticipants?: number;
  /** Not used to limit bookings; set `max_participants` on group services instead. */
  capacity?: number;
  /** Whether the service is offered; inactive services can't be booked. */
  isActive?: boolean;
  /** Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals. */
  anyStaffMember?: boolean;
  /** Staff assigned to this service; must be empty for kind='rental'. */
  staffIds?: string[];
  /** Assets, such as rooms or equipment, this service can be booked on. */
  assetIds?: string[];
  /** How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind. */
  advanceBookingMinutes?: number;
  /** Locations where this service is offered; empty list means all locations. */
  locationIds?: string[];
  /** Whether the service is listed on the public booking page. */
  displayOnBookingPage?: boolean;
  /** Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`. */
  travelMinutes?: number;
  /** Add travel time before the appointment (outbound trip). */
  travelBefore?: boolean;
  /** Add travel time after the appointment (return trip). */
  travelAfter?: boolean;
  /** Time-bound discounts applicable to this service or specific variants. */
  promotions?: ReceptionServicePromotion[];
  /** The service's ID. */
  id: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** Unix timestamp (seconds since epoch) */
  updatedAtUnix?: UnixTimestamp;
  /** Duration of the first variant. */
  durationMinutes?: number;
  /** Price of the first variant. */
  price?: number;
}
/**
 * zurg schema for the ReceptionService model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionService: core.serialization.Schema<any, ReceptionService> =
  core.serialization.object({
    pricingMode: core.serialization.property(
      'pricing_mode',
      core.serialization.lazy(() => pricingMode).optional(),
    ),
    intakeQuestions: core.serialization.property(
      'intake_questions',
      core.serialization.list(core.serialization.lazy(() => receptionIntakeQuestion)).optional(),
    ),
    groups: core.serialization
      .list(core.serialization.lazy(() => receptionGroupMembership))
      .optional(),
    ungroupedRank: core.serialization.property(
      'ungrouped_rank',
      core.serialization.number().optional(),
    ),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    variants: core.serialization.list(core.serialization.lazy(() => receptionServiceVariant)),
    kind: core.serialization.lazy(() => receptionServiceKind).optional(),
    bufferMinutes: core.serialization.property(
      'buffer_minutes',
      core.serialization.number().optional(),
    ),
    serviceLocation: core.serialization.property(
      'service_location',
      core.serialization.lazy(() => serviceLocationType).optional(),
    ),
    addOns: core.serialization.property(
      'add_ons',
      core.serialization.list(core.serialization.lazy(() => receptionAddOn)).optional(),
    ),
    maxParticipants: core.serialization.property(
      'max_participants',
      core.serialization.number().optional(),
    ),
    capacity: core.serialization.number().optional(),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
    anyStaffMember: core.serialization.property(
      'any_staff_member',
      core.serialization.boolean().optional(),
    ),
    staffIds: core.serialization.property(
      'staff_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    assetIds: core.serialization.property(
      'asset_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    advanceBookingMinutes: core.serialization.property(
      'advance_booking_minutes',
      core.serialization.number().optional(),
    ),
    locationIds: core.serialization.property(
      'location_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    displayOnBookingPage: core.serialization.property(
      'display_on_booking_page',
      core.serialization.boolean().optional(),
    ),
    travelMinutes: core.serialization.property(
      'travel_minutes',
      core.serialization.number().optional(),
    ),
    travelBefore: core.serialization.property(
      'travel_before',
      core.serialization.boolean().optional(),
    ),
    travelAfter: core.serialization.property(
      'travel_after',
      core.serialization.boolean().optional(),
    ),
    promotions: core.serialization
      .list(core.serialization.lazy(() => receptionServicePromotion))
      .optional(),
    id: core.serialization.string(),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property(
      'updated_at_unix',
      core.serialization.number().optional(),
    ),
    durationMinutes: core.serialization.property(
      'duration_minutes',
      core.serialization.number().optional(),
    ),
    price: core.serialization.number().optional(),
  });
export const receptionServiceResponse = receptionService;
export const receptionServiceRequest = receptionService;
