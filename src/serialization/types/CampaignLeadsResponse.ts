import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignLeadsResponseRequest,
  campaignLeadsResponseResponse,
} from '../../api/types/CampaignLeadsResponse';
import type { LeadView } from './LeadView';

export const CampaignLeadsResponse: core.serialization.Schema<
  CampaignLeadsResponse.Raw,
  ElevenLabs.CampaignLeadsResponse
> = campaignLeadsResponseResponse;

export declare namespace CampaignLeadsResponse {
  export interface Raw {
    leads: LeadView.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
