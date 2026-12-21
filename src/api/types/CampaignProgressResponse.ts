import * as core from '../../core';
import { LeadsProgress, leadsProgress } from './LeadsProgress';
import { ConversationProgress, conversationProgress } from './ConversationProgress';

export interface CampaignProgressResponse {
  leads: LeadsProgress;
  conversations: ConversationProgress;
  /** When the next call is due; unset when none is scheduled. */
  nextCallTimeUnix?: number;
}
/**
 * zurg schema for the CampaignProgressResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignProgressResponse: core.serialization.Schema<any, CampaignProgressResponse> =
  core.serialization.object({
    leads: core.serialization.lazy(() => leadsProgress),
    conversations: core.serialization.lazy(() => conversationProgress),
    nextCallTimeUnix: core.serialization.property(
      'next_call_time_unix',
      core.serialization.number().optional(),
    ),
  });
export const campaignProgressResponseResponse = campaignProgressResponse;
export const campaignProgressResponseRequest = campaignProgressResponse;
