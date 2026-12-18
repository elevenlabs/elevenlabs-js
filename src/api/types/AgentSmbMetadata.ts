import * as core from '../../core';
import { SmbAgentType, smbAgentType } from './SmbAgentType';

/**
 * Identifies an agent as part of the SMB product.
 */
export interface AgentSmbMetadata {
  agentType: SmbAgentType;
  /** True for pre-signup onboarding agents that have not yet been transferred to a user workspace. */
  isEphemeral?: boolean;
  /** Hash of the SMB data+code inputs this agent was last regenerated against; the conversation-start drift gate. None (unstamped) regenerates once on the next conversation. */
  sourceFingerprint?: string;
}
/**
 * zurg schema for the AgentSmbMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSmbMetadata: core.serialization.Schema<any, AgentSmbMetadata> =
  core.serialization.object({
    agentType: core.serialization.property(
      'agent_type',
      core.serialization.lazy(() => smbAgentType),
    ),
    isEphemeral: core.serialization.property(
      'is_ephemeral',
      core.serialization.boolean().optional(),
    ),
    sourceFingerprint: core.serialization.property(
      'source_fingerprint',
      core.serialization.string().optional(),
    ),
  });
export const agentSmbMetadataResponse = agentSmbMetadata;
export const agentSmbMetadataRequest = agentSmbMetadata;
