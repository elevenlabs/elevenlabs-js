import * as core from '../../core';

export interface SegmentMigrationResponse {
  version: number;
}
/**
 * zurg schema for the SegmentMigrationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentMigrationResponse: core.serialization.Schema<any, SegmentMigrationResponse> =
  core.serialization.object({
    version: core.serialization.number(),
  });
export const segmentMigrationResponseResponse = segmentMigrationResponse;
export const segmentMigrationResponseRequest = segmentMigrationResponse;
