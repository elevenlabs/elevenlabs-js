import * as core from '../../core';
import { CampaignResponse, campaignResponse } from './CampaignResponse';

export interface CampaignPageResponse {
  campaigns: CampaignResponse[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the CampaignPageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignPageResponse: core.serialization.Schema<any, CampaignPageResponse> =
  core.serialization.object({
    campaigns: core.serialization.list(core.serialization.lazy(() => campaignResponse)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const campaignPageResponseResponse = campaignPageResponse;
export const campaignPageResponseRequest = campaignPageResponse;
