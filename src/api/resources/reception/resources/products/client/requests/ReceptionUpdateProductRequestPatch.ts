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
  OrderFulfillmentType,
  orderFulfillmentType,
} from '../../../../../../types/OrderFulfillmentType';

export interface ReceptionUpdateProductRequestPatch {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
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
  /** Price of the product; null for no listed price. */
  price?: number;
  /** False hides the product without deleting it. */
  isActive?: boolean;
  /** False keeps the product listed (callers can ask about it) but not orderable. */
  orderable?: boolean;
  /** Fulfillment options customers may choose when ordering this product. */
  allowedFulfillmentTypes?: OrderFulfillmentType[];
  /** Locations where this product is sold; empty list means all locations. */
  locationIds?: string[];
  /** Whether this product is counted. Switching it only changes the mode: turning it on keeps whatever is already on hand, turning it off drops the counts. Use the stock endpoints to change the amounts themselves. */
  trackQuantity?: boolean;
}
