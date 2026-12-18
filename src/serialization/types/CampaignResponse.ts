import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignResponseRequest,
  campaignResponseResponse,
} from '../../api/types/CampaignResponse';
import type { CampaignPolicySnapshot } from './CampaignPolicySnapshot';
import type { CampaignResponseChannelConfig } from './CampaignResponseChannelConfig';
import type { CampaignSource } from './CampaignSource';
import type { CampaignStatus } from './CampaignStatus';
import type { CampaignSummaryCounts } from './CampaignSummaryCounts';
import type { CampaignVariant } from './CampaignVariant';
import type { OutboundChannel } from './OutboundChannel';
import type { OutboundMode } from './OutboundMode';

export const CampaignResponse: core.serialization.Schema<
  CampaignResponse.Raw,
  ElevenLabs.CampaignResponse
> = campaignResponseResponse;

export declare namespace CampaignResponse {
  export interface Raw {
    campaign_id: string;
    call_name: string;
    agent_id: string;
    channel_config: CampaignResponseChannelConfig.Raw;
    status: CampaignStatus.Raw;
    policy: CampaignPolicySnapshot.Raw;
    variant: CampaignVariant.Raw;
    source: CampaignSource.Raw | null;
    created_at_unix: number;
    scheduled_time_unix: number | null;
    updated_at_unix: number;
    branch_id: string | null;
    environment: string | null;
    target_concurrency_limit: number | null;
    channel: OutboundChannel.Raw;
    mode: OutboundMode.Raw;
    counts: CampaignSummaryCounts.Raw;
    agent_name: string;
  }
}
