import * as core from '../../core';

export interface SubscriptionUsageResponseModel {
  /** The rollover credits quota. */
  rolloverCreditsQuota: number;
  /** The subscription cycle credits quota. */
  subscriptionCycleCreditsQuota: number;
  /** The manually gifted credits quota. */
  manuallyGiftedCreditsQuota: number;
  /** The payg credits quota. */
  paygCreditsQuota?: number;
  /** The rollover credits used. */
  rolloverCreditsUsed: number;
  /** The subscription cycle credits used. */
  subscriptionCycleCreditsUsed: number;
  /** The manually gifted credits used. */
  manuallyGiftedCreditsUsed: number;
  /** The payg credits used. */
  paygCreditsUsed?: number;
  /** The paid usage based credits used. */
  paidUsageBasedCreditsUsed: number;
  /** The actual reported credits. */
  actualReportedCredits: number;
}
/**
 * zurg schema for the SubscriptionUsageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subscriptionUsageResponseModel: core.serialization.Schema<
  any,
  SubscriptionUsageResponseModel
> = core.serialization.object({
  rolloverCreditsQuota: core.serialization.property(
    'rollover_credits_quota',
    core.serialization.number(),
  ),
  subscriptionCycleCreditsQuota: core.serialization.property(
    'subscription_cycle_credits_quota',
    core.serialization.number(),
  ),
  manuallyGiftedCreditsQuota: core.serialization.property(
    'manually_gifted_credits_quota',
    core.serialization.number(),
  ),
  paygCreditsQuota: core.serialization.property(
    'payg_credits_quota',
    core.serialization.number().optional(),
  ),
  rolloverCreditsUsed: core.serialization.property(
    'rollover_credits_used',
    core.serialization.number(),
  ),
  subscriptionCycleCreditsUsed: core.serialization.property(
    'subscription_cycle_credits_used',
    core.serialization.number(),
  ),
  manuallyGiftedCreditsUsed: core.serialization.property(
    'manually_gifted_credits_used',
    core.serialization.number(),
  ),
  paygCreditsUsed: core.serialization.property(
    'payg_credits_used',
    core.serialization.number().optional(),
  ),
  paidUsageBasedCreditsUsed: core.serialization.property(
    'paid_usage_based_credits_used',
    core.serialization.number(),
  ),
  actualReportedCredits: core.serialization.property(
    'actual_reported_credits',
    core.serialization.number(),
  ),
});
export const subscriptionUsageResponseModelResponse = subscriptionUsageResponseModel;
export const subscriptionUsageResponseModelRequest = subscriptionUsageResponseModel;
