import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignConfigInputRequest,
  campaignConfigInputResponse,
} from '../../api/types/CampaignConfigInput';
import type { AgentPolicyOverrideInput } from './AgentPolicyOverrideInput';
import type { PolicyConfigInput } from './PolicyConfigInput';

export const CampaignConfigInput: core.serialization.Schema<
  CampaignConfigInput.Raw,
  ElevenLabs.CampaignConfigInput
> = campaignConfigInputResponse;

export declare namespace CampaignConfigInput {
  export interface Raw {
    policy?: PolicyConfigInput.Raw | null;
    agent_policies?: Record<string, AgentPolicyOverrideInput.Raw> | null;
    whatsapp_voice_policy?: AgentPolicyOverrideInput.Raw | null;
  }
}
