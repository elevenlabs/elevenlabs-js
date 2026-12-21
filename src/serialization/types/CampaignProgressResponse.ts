import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignProgressResponseRequest,
  campaignProgressResponseResponse,
} from '../../api/types/CampaignProgressResponse';
import type { ConversationProgress } from './ConversationProgress';
import type { LeadsProgress } from './LeadsProgress';

export const CampaignProgressResponse: core.serialization.Schema<
  CampaignProgressResponse.Raw,
  ElevenLabs.CampaignProgressResponse
> = campaignProgressResponseResponse;

export declare namespace CampaignProgressResponse {
  export interface Raw {
    leads: LeadsProgress.Raw;
    conversations: ConversationProgress.Raw;
    next_call_time_unix: number | null;
  }
}
