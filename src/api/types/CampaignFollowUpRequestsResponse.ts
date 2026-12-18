import * as core from '../../core';
import { FollowUpRequestCounts, followUpRequestCounts } from './FollowUpRequestCounts';

export interface CampaignFollowUpRequestsResponse {
  callbacks: FollowUpRequestCounts;
  redirects: FollowUpRequestCounts;
}
/**
 * zurg schema for the CampaignFollowUpRequestsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignFollowUpRequestsResponse: core.serialization.Schema<
  any,
  CampaignFollowUpRequestsResponse
> = core.serialization.object({
  callbacks: core.serialization.lazy(() => followUpRequestCounts),
  redirects: core.serialization.lazy(() => followUpRequestCounts),
});
export const campaignFollowUpRequestsResponseResponse = campaignFollowUpRequestsResponse;
export const campaignFollowUpRequestsResponseRequest = campaignFollowUpRequestsResponse;
