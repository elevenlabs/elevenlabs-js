import * as core from '../../core';

export interface AgentTransferOutput {
  agentId?: string;
  branchId?: string;
  nodeId?: string;
  condition: string;
  delayMs?: number;
  transferMessage?: string;
  enableTransferredAgentFirstMessage?: boolean;
  isWorkflowNodeTransfer?: boolean;
  /** Defines whether TTS client overrides should be carried over to the transferred agent. */
  preserveClientTtsOverrides?: boolean;
  /** Defines whether the base voice, TTS model and voice settings should be carried over to the transferred agent. */
  preserveVoiceSettings?: boolean;
}
/**
 * zurg schema for the AgentTransferOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentTransferOutput: core.serialization.Schema<any, AgentTransferOutput> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    nodeId: core.serialization.property('node_id', core.serialization.string().optional()),
    condition: core.serialization.string(),
    delayMs: core.serialization.property('delay_ms', core.serialization.number().optional()),
    transferMessage: core.serialization.property(
      'transfer_message',
      core.serialization.string().optional(),
    ),
    enableTransferredAgentFirstMessage: core.serialization.property(
      'enable_transferred_agent_first_message',
      core.serialization.boolean().optional(),
    ),
    isWorkflowNodeTransfer: core.serialization.property(
      'is_workflow_node_transfer',
      core.serialization.boolean().optional(),
    ),
    preserveClientTtsOverrides: core.serialization.property(
      'preserve_client_tts_overrides',
      core.serialization.boolean().optional(),
    ),
    preserveVoiceSettings: core.serialization.property(
      'preserve_voice_settings',
      core.serialization.boolean().optional(),
    ),
  });
export const agentTransferOutputResponse = agentTransferOutput;
export const agentTransferOutputRequest = agentTransferOutput;
