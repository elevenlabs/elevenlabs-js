import * as core from '../../core';

export interface FollowUpRequestCounts {
  /** How many times contacts asked. */
  requested: number;
  /** Requests by what the campaign did about them; adds up to `requested`. Missing keys mean none. */
  requestedByDisposition: Record<string, number>;
  /** Leads that asked at least once. */
  distinctLeads: number;
}
/**
 * zurg schema for the FollowUpRequestCounts model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const followUpRequestCounts: core.serialization.Schema<any, FollowUpRequestCounts> =
  core.serialization.object({
    requested: core.serialization.number(),
    requestedByDisposition: core.serialization.property(
      'requested_by_disposition',
      core.serialization.record(core.serialization.string(), core.serialization.number()),
    ),
    distinctLeads: core.serialization.property('distinct_leads', core.serialization.number()),
  });
export const followUpRequestCountsResponse = followUpRequestCounts;
export const followUpRequestCountsRequest = followUpRequestCounts;
