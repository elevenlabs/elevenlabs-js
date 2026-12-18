import * as core from '../../core';

/**
 * Platform limit with usage computed externally. Example: PVCs use the count_owned_pro_voices_in_billing_group function to compute the usage.
 */
export interface ComputedUsagePlatformLimit {
  limit?: number;
}
/**
 * zurg schema for the ComputedUsagePlatformLimit model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const computedUsagePlatformLimit: core.serialization.Schema<
  any,
  ComputedUsagePlatformLimit
> = core.serialization.object({
  limit: core.serialization.number().optional(),
});
export const computedUsagePlatformLimitResponse = computedUsagePlatformLimit;
export const computedUsagePlatformLimitRequest = computedUsagePlatformLimit;
