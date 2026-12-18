import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignConfigOutputRequest,
  campaignConfigOutputResponse,
} from '../../api/types/CampaignConfigOutput';
import type { AgentPolicyOverrideOutput } from './AgentPolicyOverrideOutput';
import type { PolicyConfigOutput } from './PolicyConfigOutput';

export const CampaignConfigOutput: core.serialization.Schema<
  CampaignConfigOutput.Raw,
  ElevenLabs.CampaignConfigOutput
> = campaignConfigOutputResponse;

export declare namespace CampaignConfigOutput {
  export interface Raw {
    policy?: PolicyConfigOutput.Raw | null;
    agent_policies?: Record<string, AgentPolicyOverrideOutput.Raw> | null;
    whatsapp_voice_policy?: AgentPolicyOverrideOutput.Raw | null;
  }
}
