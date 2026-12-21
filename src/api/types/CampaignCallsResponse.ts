import * as core from '../../core';
import { CallView, callView } from './CallView';

export interface CampaignCallsResponse {
  calls: CallView[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the CampaignCallsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignCallsResponse: core.serialization.Schema<any, CampaignCallsResponse> =
  core.serialization.object({
    calls: core.serialization.list(core.serialization.lazy(() => callView)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const campaignCallsResponseResponse = campaignCallsResponse;
export const campaignCallsResponseRequest = campaignCallsResponse;
