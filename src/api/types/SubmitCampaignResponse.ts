import * as core from '../../core';
import { CampaignResponse, campaignResponse } from './CampaignResponse';

export interface SubmitCampaignResponse {
  campaign: CampaignResponse;
  /** False when the request repeated an earlier one and returned its campaign. */
  created: boolean;
  /** Whether calling starts right away rather than at the next calling window. */
  withinCallingWindow: boolean;
}
/**
 * zurg schema for the SubmitCampaignResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitCampaignResponse: core.serialization.Schema<any, SubmitCampaignResponse> =
  core.serialization.object({
    campaign: core.serialization.lazy(() => campaignResponse),
    created: core.serialization.boolean(),
    withinCallingWindow: core.serialization.property(
      'within_calling_window',
      core.serialization.boolean(),
    ),
  });
export const submitCampaignResponseResponse = submitCampaignResponse;
export const submitCampaignResponseRequest = submitCampaignResponse;
