import * as core from '../../core';
import {
  CampaignResponseChannelConfig,
  campaignResponseChannelConfig,
} from './CampaignResponseChannelConfig';
import { CampaignStatus, campaignStatus } from './CampaignStatus';
import { CampaignPolicySnapshot, campaignPolicySnapshot } from './CampaignPolicySnapshot';
import { CampaignVariant, campaignVariant } from './CampaignVariant';
import { CampaignSource, campaignSource } from './CampaignSource';
import { OutboundChannel, outboundChannel } from './OutboundChannel';
import { OutboundMode, outboundMode } from './OutboundMode';
import { CampaignSummaryCounts, campaignSummaryCounts } from './CampaignSummaryCounts';

export interface CampaignResponse {
  campaignId: string;
  /** The campaign's name. */
  callName: string;
  agentId: string;
  channelConfig: CampaignResponseChannelConfig;
  status: CampaignStatus;
  /** The policy the campaign took when it was created, laid out like a submitted `policy`. */
  policy: CampaignPolicySnapshot;
  variant: CampaignVariant;
  /** Whether the campaign was created in the app or through the API. */
  source?: CampaignSource;
  createdAtUnix: number;
  /** When the campaign starts calling; unset to start once created. */
  scheduledTimeUnix?: number;
  updatedAtUnix: number;
  /** The agent branch the campaign calls with. */
  branchId?: string;
  /** The environment the agent's environment variables resolve in. */
  environment?: string;
  /** The most calls the campaign places at once. */
  targetConcurrencyLimit?: number;
  channel: OutboundChannel;
  mode: OutboundMode;
  counts: CampaignSummaryCounts;
  agentName: string;
}
/**
 * zurg schema for the CampaignResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignResponse: core.serialization.Schema<any, CampaignResponse> =
  core.serialization.object({
    campaignId: core.serialization.property('campaign_id', core.serialization.string()),
    callName: core.serialization.property('call_name', core.serialization.string()),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    channelConfig: core.serialization.property(
      'channel_config',
      core.serialization.lazy(() => campaignResponseChannelConfig),
    ),
    status: core.serialization.lazy(() => campaignStatus),
    policy: core.serialization.lazy(() => campaignPolicySnapshot),
    variant: core.serialization.lazy(() => campaignVariant),
    source: core.serialization.lazy(() => campaignSource).optional(),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    scheduledTimeUnix: core.serialization.property(
      'scheduled_time_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    environment: core.serialization.string().optional(),
    targetConcurrencyLimit: core.serialization.property(
      'target_concurrency_limit',
      core.serialization.number().optional(),
    ),
    channel: core.serialization.lazy(() => outboundChannel),
    mode: core.serialization.lazy(() => outboundMode),
    counts: core.serialization.lazy(() => campaignSummaryCounts),
    agentName: core.serialization.property('agent_name', core.serialization.string()),
  });
export const campaignResponseResponse = campaignResponse;
export const campaignResponseRequest = campaignResponse;
