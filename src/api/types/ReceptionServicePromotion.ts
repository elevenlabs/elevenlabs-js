import * as core from '../../core';
import { PromotionTarget, promotionTarget } from './PromotionTarget';
import { StrippedStr } from './StrippedStr';

/**
 * A time-bound promotion on a service/variant or on add-ons.
 */
export interface ReceptionServicePromotion {
  /** Stable ID of this promotion. */
  id?: string;
  name: StrippedStr;
  /** What a promotion discounts: the service price or add-on prices. */
  target?: PromotionTarget;
  /** When set (target=service), the promotion applies only to this variant. */
  variantId?: string;
  /** When set (target=add_on), the promotion applies only to this add-on. */
  addOnId?: string;
  /** The final price when this promotion is applied to a matching line item. */
  promotionalPrice: number;
  /** Days when the promotion is active (0=Monday, 6=Sunday); empty means every day. */
  daysOfWeek?: number[];
  /** First day the promotion applies, inclusive. */
  startDate: string;
  /** Last day the promotion applies, inclusive; on or after `start_date`. */
  endDate: string;
  /** Whether the promotion applies; inactive promotions are ignored. */
  isActive?: boolean;
}
/**
 * zurg schema for the ReceptionServicePromotion model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionServicePromotion: core.serialization.Schema<any, ReceptionServicePromotion> =
  core.serialization.object({
    id: core.serialization.string().optional(),
    name: core.serialization.string(),
    target: core.serialization.lazy(() => promotionTarget).optional(),
    variantId: core.serialization.property('variant_id', core.serialization.string().optional()),
    addOnId: core.serialization.property('add_on_id', core.serialization.string().optional()),
    promotionalPrice: core.serialization.property('promotional_price', core.serialization.number()),
    daysOfWeek: core.serialization.property(
      'days_of_week',
      core.serialization.list(core.serialization.number()).optional(),
    ),
    startDate: core.serialization.property('start_date', core.serialization.string()),
    endDate: core.serialization.property('end_date', core.serialization.string()),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
  });
export const receptionServicePromotionResponse = receptionServicePromotion;
export const receptionServicePromotionRequest = receptionServicePromotion;
