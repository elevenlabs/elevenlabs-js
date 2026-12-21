import * as core from '../../core';
import {
  ProvisionResellerWorkspaceSubscriptionBillingPeriod,
  provisionResellerWorkspaceSubscriptionBillingPeriod,
} from './ProvisionResellerWorkspaceSubscriptionBillingPeriod';

export interface ProvisionResellerWorkspaceSubscription {
  tierId: string;
  billingPeriod?: ProvisionResellerWorkspaceSubscriptionBillingPeriod;
}
/**
 * zurg schema for the ProvisionResellerWorkspaceSubscription model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const provisionResellerWorkspaceSubscription: core.serialization.Schema<
  any,
  ProvisionResellerWorkspaceSubscription
> = core.serialization.object({
  tierId: core.serialization.property('tier_id', core.serialization.string()),
  billingPeriod: core.serialization.property(
    'billing_period',
    core.serialization.lazy(() => provisionResellerWorkspaceSubscriptionBillingPeriod).optional(),
  ),
});
export const provisionResellerWorkspaceSubscriptionResponse =
  provisionResellerWorkspaceSubscription;
export const provisionResellerWorkspaceSubscriptionRequest = provisionResellerWorkspaceSubscription;
