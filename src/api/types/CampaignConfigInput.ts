import * as core from '../../core';
import { PolicyConfigInput, policyConfigInput } from './PolicyConfigInput';
import { AgentPolicyOverrideInput, agentPolicyOverrideInput } from './AgentPolicyOverrideInput';

export interface CampaignConfigInput {
  policy?: PolicyConfigInput;
  /** Overrides of `policy`, keyed by agent ID. */
  agentPolicies?: Record<string, AgentPolicyOverrideInput>;
  /** Overrides for WhatsApp voice campaigns, layered between the workspace policy and an agent's overrides. Sections left out follow WhatsApp voice's built-in defaults. */
  whatsappVoicePolicy?: AgentPolicyOverrideInput;
}
/**
 * zurg schema for the CampaignConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignConfigInput: core.serialization.Schema<any, CampaignConfigInput> =
  core.serialization.object({
    policy: core.serialization.lazy(() => policyConfigInput).optional(),
    agentPolicies: core.serialization.property(
      'agent_policies',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => agentPolicyOverrideInput),
        )
        .optional(),
    ),
    whatsappVoicePolicy: core.serialization.property(
      'whatsapp_voice_policy',
      core.serialization.lazy(() => agentPolicyOverrideInput).optional(),
    ),
  });
export const campaignConfigInputResponse = campaignConfigInput;
export const campaignConfigInputRequest = campaignConfigInput;
