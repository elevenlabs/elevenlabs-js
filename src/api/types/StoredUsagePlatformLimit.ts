import * as core from '../../core';

/**
 * Platform limit with usage stored in Firestore. Example: credit usage tracked in Firestore.
 */
export interface StoredUsagePlatformLimit {
  limit?: number;
  /** Current usage */
  usage?: number;
}
/**
 * zurg schema for the StoredUsagePlatformLimit model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const storedUsagePlatformLimit: core.serialization.Schema<any, StoredUsagePlatformLimit> =
  core.serialization.object({
    limit: core.serialization.number().optional(),
    usage: core.serialization.number().optional(),
  });
export const storedUsagePlatformLimitResponse = storedUsagePlatformLimit;
export const storedUsagePlatformLimitRequest = storedUsagePlatformLimit;
