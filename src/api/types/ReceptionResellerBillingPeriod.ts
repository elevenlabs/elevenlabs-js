import * as core from '../../core';
import { BillingPeriod, billingPeriod } from './BillingPeriod';
import { ReceptionGrantReason, receptionGrantReason } from './ReceptionGrantReason';
import { ResellerPeriodTier, resellerPeriodTier } from './ResellerPeriodTier';
import { ResellerPeriodCounters, resellerPeriodCounters } from './ResellerPeriodCounters';

export interface ReceptionResellerBillingPeriod {
  billingCycleId: string;
  /** An annual term has one period per monthly allowance. */
  billingPeriod?: BillingPeriod;
  startUnix: number;
  /** When the period closed; earlier than scheduled after a tier change. */
  endUnix: number;
  /** Why a period ended. Stripe values map from ``invoice.billing_reason``. */
  closedBy: ReceptionGrantReason;
  tier: ResellerPeriodTier;
  counters: ResellerPeriodCounters;
}
/**
 * zurg schema for the ReceptionResellerBillingPeriod model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionResellerBillingPeriod: core.serialization.Schema<
  any,
  ReceptionResellerBillingPeriod
> = core.serialization.object({
  billingCycleId: core.serialization.property('billing_cycle_id', core.serialization.string()),
  billingPeriod: core.serialization.property(
    'billing_period',
    core.serialization.lazy(() => billingPeriod).optional(),
  ),
  startUnix: core.serialization.property('start_unix', core.serialization.number()),
  endUnix: core.serialization.property('end_unix', core.serialization.number()),
  closedBy: core.serialization.property(
    'closed_by',
    core.serialization.lazy(() => receptionGrantReason),
  ),
  tier: core.serialization.lazy(() => resellerPeriodTier),
  counters: core.serialization.lazy(() => resellerPeriodCounters),
});
export const receptionResellerBillingPeriodResponse = receptionResellerBillingPeriod;
export const receptionResellerBillingPeriodRequest = receptionResellerBillingPeriod;
