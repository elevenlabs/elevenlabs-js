import * as core from '../../core';
import { CampaignResponse, campaignResponse } from './CampaignResponse';

export interface AddLeadsResponse {
  campaign: CampaignResponse;
  /** Recipients the campaign didn't have yet. */
  added: number;
}
/**
 * zurg schema for the AddLeadsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addLeadsResponse: core.serialization.Schema<any, AddLeadsResponse> =
  core.serialization.object({
    campaign: core.serialization.lazy(() => campaignResponse),
    added: core.serialization.number(),
  });
export const addLeadsResponseResponse = addLeadsResponse;
export const addLeadsResponseRequest = addLeadsResponse;
