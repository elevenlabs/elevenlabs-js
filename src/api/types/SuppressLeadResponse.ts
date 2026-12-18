import * as core from '../../core';

export interface SuppressLeadResponse {
  campaignId: string;
  leadId: string;
  /** Whether a call already handed off for dialing may still go through. */
  hasCallsInFlight: boolean;
}
/**
 * zurg schema for the SuppressLeadResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const suppressLeadResponse: core.serialization.Schema<any, SuppressLeadResponse> =
  core.serialization.object({
    campaignId: core.serialization.property('campaign_id', core.serialization.string()),
    leadId: core.serialization.property('lead_id', core.serialization.string()),
    hasCallsInFlight: core.serialization.property(
      'has_calls_in_flight',
      core.serialization.boolean(),
    ),
  });
export const suppressLeadResponseResponse = suppressLeadResponse;
export const suppressLeadResponseRequest = suppressLeadResponse;
