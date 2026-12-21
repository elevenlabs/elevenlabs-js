import * as core from '../../core';

export interface PauseAllCampaignsResponse {
  pausedCampaignIds: string[];
}
/**
 * zurg schema for the PauseAllCampaignsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pauseAllCampaignsResponse: core.serialization.Schema<any, PauseAllCampaignsResponse> =
  core.serialization.object({
    pausedCampaignIds: core.serialization.property(
      'paused_campaign_ids',
      core.serialization.list(core.serialization.string()),
    ),
  });
export const pauseAllCampaignsResponseResponse = pauseAllCampaignsResponse;
export const pauseAllCampaignsResponseRequest = pauseAllCampaignsResponse;
