import * as core from '../../core';
import {
  PendingSubscriptionSwitchResponseModelKind,
  pendingSubscriptionSwitchResponseModelKind,
} from './PendingSubscriptionSwitchResponseModelKind';
import {
  PendingSubscriptionSwitchResponseModelNextTier,
  pendingSubscriptionSwitchResponseModelNextTier,
} from './PendingSubscriptionSwitchResponseModelNextTier';
import { BillingPeriod, billingPeriod } from './BillingPeriod';

export interface PendingSubscriptionSwitchResponseModel {
  kind?: 'change';
  /** The tier to change to. */
  nextTier: PendingSubscriptionSwitchResponseModelNextTier;
  nextBillingPeriod: BillingPeriod;
  /** The timestamp of the change. */
  timestampSeconds: number;
}
/**
 * zurg schema for the PendingSubscriptionSwitchResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pendingSubscriptionSwitchResponseModel: core.serialization.Schema<
  any,
  PendingSubscriptionSwitchResponseModel
> = core.serialization.object({
  nextTier: core.serialization.property(
    'next_tier',
    core.serialization.lazy(() => pendingSubscriptionSwitchResponseModelNextTier),
  ),
  nextBillingPeriod: core.serialization.property(
    'next_billing_period',
    core.serialization.lazy(() => billingPeriod),
  ),
  timestampSeconds: core.serialization.property('timestamp_seconds', core.serialization.number()),
}) as unknown as core.serialization.Schema<any, PendingSubscriptionSwitchResponseModel>;
export const pendingSubscriptionSwitchResponseModelResponse =
  pendingSubscriptionSwitchResponseModel;
export const pendingSubscriptionSwitchResponseModelRequest = pendingSubscriptionSwitchResponseModel;
