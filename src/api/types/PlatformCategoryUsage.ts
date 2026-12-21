import * as core from '../../core';

/**
 * Accumulated charge for a single :class:`PlatformCategory`.
 */
export interface PlatformCategoryUsage {
  credits?: number;
  price?: number;
  quantity?: number;
}
/**
 * zurg schema for the PlatformCategoryUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const platformCategoryUsage: core.serialization.Schema<any, PlatformCategoryUsage> =
  core.serialization.object({
    credits: core.serialization.number().optional(),
    price: core.serialization.number().optional(),
    quantity: core.serialization.number().optional(),
  });
export const platformCategoryUsageResponse = platformCategoryUsage;
export const platformCategoryUsageRequest = platformCategoryUsage;
