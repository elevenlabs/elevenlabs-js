import { PricingMode, pricingMode } from '../../../../../../types/PricingMode';
import {
  ReceptionIntakeQuestion,
  receptionIntakeQuestion,
} from '../../../../../../types/ReceptionIntakeQuestion';
import {
  ReceptionGroupMembership,
  receptionGroupMembership,
} from '../../../../../../types/ReceptionGroupMembership';
import { StrippedStr } from '../../../../../../types/StrippedStr';
import {
  ReceptionServiceVariant,
  receptionServiceVariant,
} from '../../../../../../types/ReceptionServiceVariant';
import {
  ReceptionServiceKind,
  receptionServiceKind,
} from '../../../../../../types/ReceptionServiceKind';
import {
  ServiceLocationType,
  serviceLocationType,
} from '../../../../../../types/ServiceLocationType';
import { ReceptionAddOn, receptionAddOn } from '../../../../../../types/ReceptionAddOn';
import {
  ReceptionServicePromotion,
  receptionServicePromotion,
} from '../../../../../../types/ReceptionServicePromotion';

export interface ReceptionConfirmServiceUpdateRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Also update the price on the service's future bookings. */
  reprice?: boolean;
  /**
   * Whether a catalog item's price and duration are known up front.
   *
   * - `fixed`: the catalog price and duration apply (the default).
   * - `quote`: neither is known until the owner has seen the job. The
   *   receptionist collects intake answers and files a quote request instead
   *   of booking a slot or taking an order.
   */
  pricingMode?: PricingMode;
  /** Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment). */
  intakeQuestions?: ReceptionIntakeQuestion[];
  /** Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group. */
  groups?: ReceptionGroupMembership[];
  /** Display position among items with no group; `null` sorts last. Change it with the reorder endpoint. */
  ungroupedRank?: number;
  name?: StrippedStr;
  description?: StrippedStr;
  /** Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration. */
  variants?: ReceptionServiceVariant[];
  /**
   * What a service books.
   *
   * - `classic`: a staff-delivered service (haircut, consultation, massage, ...).
   * - `rental`: an asset reservation (court, room, equipment).
   * - `group`: seats in a multi-participant session (class, workshop, tour).
   */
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
  /** Sets the first variant's duration. Ignored when `variants` is sent. */
  durationMinutes?: number;
  /** Sets the first variant's price. Ignored when `variants` is sent. */
  price?: number;
}
