import * as core from '../../core';
import { PolicyConfigOutput, policyConfigOutput } from './PolicyConfigOutput';
import { AgentPolicyOverrideOutput, agentPolicyOverrideOutput } from './AgentPolicyOverrideOutput';

export interface CampaignConfigOutput {
  policy?: PolicyConfigOutput;
  /** Overrides of `policy`, keyed by agent ID. */
  agentPolicies?: Record<string, AgentPolicyOverrideOutput>;
  /** Overrides for WhatsApp voice campaigns, layered between the workspace policy and an agent's overrides. Sections left out follow WhatsApp voice's built-in defaults. */
  whatsappVoicePolicy?: AgentPolicyOverrideOutput;
}
/**
 * zurg schema for the CampaignConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignConfigOutput: core.serialization.Schema<any, CampaignConfigOutput> =
  core.serialization.object({
    policy: core.serialization.lazy(() => policyConfigOutput).optional(),
    agentPolicies: core.serialization.property(
      'agent_policies',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => agentPolicyOverrideOutput),
        )
        .optional(),
    ),
    whatsappVoicePolicy: core.serialization.property(
      'whatsapp_voice_policy',
      core.serialization.lazy(() => agentPolicyOverrideOutput).optional(),
    ),
  });
export const campaignConfigOutputResponse = campaignConfigOutput;
export const campaignConfigOutputRequest = campaignConfigOutput;
