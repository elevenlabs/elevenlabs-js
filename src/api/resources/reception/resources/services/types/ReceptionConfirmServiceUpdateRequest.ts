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
  ReceptionServiceVariant,
  receptionServiceVariant,
} from '../../../../../types/ReceptionServiceVariant';
import {
  ReceptionServiceKind,
  receptionServiceKind,
} from '../../../../../types/ReceptionServiceKind';
import { ServiceLocationType, serviceLocationType } from '../../../../../types/ServiceLocationType';
import { ReceptionAddOn, receptionAddOn } from '../../../../../types/ReceptionAddOn';
import {
  ReceptionServicePromotion,
  receptionServicePromotion,
} from '../../../../../types/ReceptionServicePromotion';
import { StrippedStr } from '../../../../../types/StrippedStr';
import { ReceptionConfirmServiceUpdateRequest } from '../client/requests/ReceptionConfirmServiceUpdateRequest';

export type { ReceptionConfirmServiceUpdateRequest };
/**
 * zurg schema for the ReceptionConfirmServiceUpdateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConfirmServiceUpdateRequest = core.serialization.object({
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
  variants: core.serialization
    .list(core.serialization.lazy(() => receptionServiceVariant))
    .optional(),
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
  travelAfter: core.serialization.property('travel_after', core.serialization.boolean().optional()),
  promotions: core.serialization
    .list(core.serialization.lazy(() => receptionServicePromotion))
    .optional(),
  durationMinutes: core.serialization.property(
    'duration_minutes',
    core.serialization.number().optional(),
  ),
  price: core.serialization.number().optional(),
});
export const receptionConfirmServiceUpdateRequestResponse = receptionConfirmServiceUpdateRequest;
export const receptionConfirmServiceUpdateRequestRequest = receptionConfirmServiceUpdateRequest;
