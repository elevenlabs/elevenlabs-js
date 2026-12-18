import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignSummaryCountsRequest,
  campaignSummaryCountsResponse,
} from '../../api/types/CampaignSummaryCounts';
import type { RecipientDeliveryCounts } from './RecipientDeliveryCounts';

export const CampaignSummaryCounts: core.serialization.Schema<
  CampaignSummaryCounts.Raw,
  ElevenLabs.CampaignSummaryCounts
> = campaignSummaryCountsResponse;

export declare namespace CampaignSummaryCounts {
  export interface Raw {
    leads: number;
    terminal_leads: number;
    open_attention: number;
    delivery?: RecipientDeliveryCounts.Raw | null;
  }
}
