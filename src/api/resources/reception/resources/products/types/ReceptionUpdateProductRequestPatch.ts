import * as core from '../../../../../../core';
import { PricingMode, pricingMode } from '../../../../../types/PricingMode';
import {
  ReceptionIntakeQuestion,
  receptionIntakeQuestion,
} from '../../../../../types/ReceptionIntakeQuestion';
import {
  ReceptionGroupMembership,
  receptionGroupMembership,
} from '../../../../../types/ReceptionGroupMembership';
import {
  OrderFulfillmentType,
  orderFulfillmentType,
} from '../../../../../types/OrderFulfillmentType';
import { StrippedStr } from '../../../../../types/StrippedStr';
import { ReceptionUpdateProductRequestPatch } from '../client/requests/ReceptionUpdateProductRequestPatch';

export type { ReceptionUpdateProductRequestPatch };
/**
 * zurg schema for the ReceptionUpdateProductRequestPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateProductRequestPatch = core.serialization.object({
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
  name: core.serialization.string().optional(),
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
  trackQuantity: core.serialization.property(
    'track_quantity',
    core.serialization.boolean().optional(),
  ),
});
export const receptionUpdateProductRequestPatchResponse = receptionUpdateProductRequestPatch;
export const receptionUpdateProductRequestPatchRequest = receptionUpdateProductRequestPatch;
