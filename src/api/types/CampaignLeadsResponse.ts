import * as core from '../../core';
import { LeadView, leadView } from './LeadView';

export interface CampaignLeadsResponse {
  leads: LeadView[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the CampaignLeadsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignLeadsResponse: core.serialization.Schema<any, CampaignLeadsResponse> =
  core.serialization.object({
    leads: core.serialization.list(core.serialization.lazy(() => leadView)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const campaignLeadsResponseResponse = campaignLeadsResponse;
export const campaignLeadsResponseRequest = campaignLeadsResponse;
