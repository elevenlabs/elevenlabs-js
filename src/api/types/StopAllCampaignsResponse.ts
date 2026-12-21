import * as core from '../../core';

export interface StopAllCampaignsResponse {
  stoppedCampaignIds: string[];
  /** Campaigns whose calls already placed are still finishing. */
  stoppingCampaignIds: string[];
}
/**
 * zurg schema for the StopAllCampaignsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const stopAllCampaignsResponse: core.serialization.Schema<any, StopAllCampaignsResponse> =
  core.serialization.object({
    stoppedCampaignIds: core.serialization.property(
      'stopped_campaign_ids',
      core.serialization.list(core.serialization.string()),
    ),
    stoppingCampaignIds: core.serialization.property(
      'stopping_campaign_ids',
      core.serialization.list(core.serialization.string()),
    ),
  });
export const stopAllCampaignsResponseResponse = stopAllCampaignsResponse;
export const stopAllCampaignsResponseRequest = stopAllCampaignsResponse;
