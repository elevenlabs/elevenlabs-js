import * as core from '../../core';
import {
  ResellerWorkspaceSubscriptionBillingPeriod,
  resellerWorkspaceSubscriptionBillingPeriod,
} from './ResellerWorkspaceSubscriptionBillingPeriod';

/**
 * A reseller-managed paid subscription, as the reseller can act on it.

Present only for a workspace the reseller actually sells to: untiered and
trial workspaces have no subscription to change or end, and are assigned to
instead.
 */
export interface ResellerWorkspaceSubscription {
  tierId: string;
  /** Price frozen at grant for the current billing cadence, not the live catalog price. */
  subscriptionPriceUsd?: number;
  /** Cadence being billed. None only for a subscription mid-provisioning. */
  billingPeriod?: ResellerWorkspaceSubscriptionBillingPeriod;
  /** When the current period ends, and so when a deferred change lands. */
  billingPeriodEndUnix: number;
  /** When the subscription ends. Set means a pending unassignment the reseller can still undo. */
  cancelAtUnix?: number;
  /** Tier this workspace drops to at the period boundary, if a downgrade is already scheduled. */
  pendingDowngradeTier?: string;
  /** When that scheduled downgrade takes effect. */
  pendingDowngradeAtUnix?: number;
}
/**
 * zurg schema for the ResellerWorkspaceSubscription model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWorkspaceSubscription: core.serialization.Schema<
  any,
  ResellerWorkspaceSubscription
> = core.serialization.object({
  tierId: core.serialization.property('tier_id', core.serialization.string()),
  subscriptionPriceUsd: core.serialization.property(
    'subscription_price_usd',
    core.serialization.number().optional(),
  ),
  billingPeriod: core.serialization.property(
    'billing_period',
    core.serialization.lazy(() => resellerWorkspaceSubscriptionBillingPeriod).optional(),
  ),
  billingPeriodEndUnix: core.serialization.property(
    'billing_period_end_unix',
    core.serialization.number(),
  ),
  cancelAtUnix: core.serialization.property(
    'cancel_at_unix',
    core.serialization.number().optional(),
  ),
  pendingDowngradeTier: core.serialization.property(
    'pending_downgrade_tier',
    core.serialization.string().optional(),
  ),
  pendingDowngradeAtUnix: core.serialization.property(
    'pending_downgrade_at_unix',
    core.serialization.number().optional(),
  ),
});
export const resellerWorkspaceSubscriptionResponse = resellerWorkspaceSubscription;
export const resellerWorkspaceSubscriptionRequest = resellerWorkspaceSubscription;
