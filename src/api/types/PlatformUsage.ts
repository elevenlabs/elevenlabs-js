import * as core from '../../core';
import { PlatformCategoryUsage, platformCategoryUsage } from './PlatformCategoryUsage';

/**
 * Per-category breakdown of ``platform_charge`` (the analogue of ``llm_usage``).
 */
export interface PlatformUsage {
  categoryUsage?: Record<string, PlatformCategoryUsage>;
}
/**
 * zurg schema for the PlatformUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const platformUsage: core.serialization.Schema<any, PlatformUsage> =
  core.serialization.object({
    categoryUsage: core.serialization.property(
      'category_usage',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => platformCategoryUsage),
        )
        .optional(),
    ),
  });
export const platformUsageResponse = platformUsage;
export const platformUsageRequest = platformUsage;
