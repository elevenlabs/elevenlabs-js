import * as core from '../../core';

export interface SyncSlackRequestersResponse {
  createdCount: number;
  existingCount: number;
  skippedCount: number;
}
/**
 * zurg schema for the SyncSlackRequestersResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const syncSlackRequestersResponse: core.serialization.Schema<
  any,
  SyncSlackRequestersResponse
> = core.serialization.object({
  createdCount: core.serialization.property('created_count', core.serialization.number()),
  existingCount: core.serialization.property('existing_count', core.serialization.number()),
  skippedCount: core.serialization.property('skipped_count', core.serialization.number()),
});
export const syncSlackRequestersResponseResponse = syncSlackRequestersResponse;
export const syncSlackRequestersResponseRequest = syncSlackRequestersResponse;
