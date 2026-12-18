import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  submitCampaignRequestRequest,
  submitCampaignRequestResponse,
} from '../../../../../../api/resources/agents/resources/outboundCampaigns/types/SubmitCampaignRequest';
import type { CampaignVariant } from '../../../../../types/CampaignVariant';
import type { PolicyConfigInput } from '../../../../../types/PolicyConfigInput';
import type { SubmitCampaignRecipient } from '../../../../../types/SubmitCampaignRecipient';
import type { SubmitCampaignRequestChannelConfig } from './SubmitCampaignRequestChannelConfig';

export const SubmitCampaignRequest: core.serialization.Schema<
  SubmitCampaignRequest.Raw,
  ElevenLabs.agents.outboundCampaigns.SubmitCampaignRequest
> = submitCampaignRequestResponse;

export declare namespace SubmitCampaignRequest {
  export interface Raw {
    call_name: string;
    agent_id: string;
    recipients: SubmitCampaignRecipient.Raw[];
    scheduled_time_unix?: number | null;
    timezone?: string | null;
    branch_id?: string | null;
    environment?: string | null;
    target_concurrency_limit?: number | null;
    idempotency_key?: string | null;
    policy?: PolicyConfigInput.Raw | null;
    variant?: CampaignVariant.Raw | null;
    channel_config: SubmitCampaignRequestChannelConfig.Raw;
  }
}
