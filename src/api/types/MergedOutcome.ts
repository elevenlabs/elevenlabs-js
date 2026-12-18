import * as core from '../../core';

export interface MergedOutcome {
  versionId: string;
  at: number;
  byUserId?: string;
}
/**
 * zurg schema for the MergedOutcome model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mergedOutcome: core.serialization.Schema<any, MergedOutcome> =
  core.serialization.object({
    versionId: core.serialization.property('version_id', core.serialization.string()),
    at: core.serialization.number(),
    byUserId: core.serialization.property('by_user_id', core.serialization.string().optional()),
  });
export const mergedOutcomeResponse = mergedOutcome;
export const mergedOutcomeRequest = mergedOutcome;
