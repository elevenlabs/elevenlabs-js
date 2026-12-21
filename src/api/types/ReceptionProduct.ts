import * as core from '../../core';
import { PricingMode, pricingMode } from './PricingMode';
import { ReceptionIntakeQuestion, receptionIntakeQuestion } from './ReceptionIntakeQuestion';
import { ReceptionGroupMembership, receptionGroupMembership } from './ReceptionGroupMembership';
import { OrderFulfillmentType, orderFulfillmentType } from './OrderFulfillmentType';
import { StrippedStr } from './StrippedStr';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * Represents a product, menu item, or catalog item.

Used for restaurants (menu), e-commerce (products), salons (retail items), etc.
 */
export interface ReceptionProduct {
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
  /** On-hand quantity by location. None means unlimited. A missing location key means zero. */
  stock?: Record<string, number>;
  /** The product's ID. */
  id: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** Unix timestamp (seconds since epoch) */
  updatedAtUnix?: UnixTimestamp;
}
/**
 * zurg schema for the ReceptionProduct model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionProduct: core.serialization.Schema<any, ReceptionProduct> =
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
    price: core.serialization.number().optional(),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
    orderable: core.serialization.boolean().optional(),
    allowedFulfillmentTypes: core.serialization.property(
      'allowed_fulfillment_types',
      core.serialization.list(core.serialization.lazy(() => orderFulfillmentType)).optional(),
    ),
    locationIds: core.serialization.property(
      'location_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    stock: core.serialization
      .record(core.serialization.string(), core.serialization.number())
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
  });
export const receptionProductResponse = receptionProduct;
export const receptionProductRequest = receptionProduct;
