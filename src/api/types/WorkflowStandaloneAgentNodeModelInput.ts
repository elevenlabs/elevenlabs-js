import * as core from '../../core';
import { PositionInput, positionInput } from './PositionInput';

export interface WorkflowStandaloneAgentNodeModelInput {
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position?: PositionInput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder?: string[];
  /** The ID of the agent to transfer the conversation to. None means transfer within the current agent. */
  agentId?: string;
  /** Optional branch ID for the target agent. None follows the target agent's traffic deployment, or uses its main branch when node_id is set. */
  branchId?: string;
  /** Optional target node ID in the destination agent's workflow. When set, the transfer starts at this node instead of the default entry node. */
  nodeId?: string;
  /** Artificial delay in milliseconds applied before transferring the conversation. */
  delayMs?: number;
  /** Optional message sent to the user before the transfer is initiated. */
  transferMessage?: string;
  /** Whether to enable the transferred agent to send its configured first message after the transfer. */
  enableTransferredAgentFirstMessage?: boolean;
  /** Defines whether TTS client overrides should be carried over to the transferred agent. */
  preserveClientTtsOverrides?: boolean;
  /** Defines whether the base voice, TTS model and voice settings should be carried over to the transferred agent. */
  preserveVoiceSettings?: boolean;
}
/**
 * zurg schema for the WorkflowStandaloneAgentNodeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowStandaloneAgentNodeModelInput: core.serialization.Schema<
  any,
  WorkflowStandaloneAgentNodeModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionInput).optional(),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  nodeId: core.serialization.property('node_id', core.serialization.string().optional()),
  delayMs: core.serialization.property('delay_ms', core.serialization.number().optional()),
  transferMessage: core.serialization.property(
    'transfer_message',
    core.serialization.string().optional(),
  ),
  enableTransferredAgentFirstMessage: core.serialization.property(
    'enable_transferred_agent_first_message',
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
export const workflowStandaloneAgentNodeModelInputResponse = workflowStandaloneAgentNodeModelInput;
export const workflowStandaloneAgentNodeModelInputRequest = workflowStandaloneAgentNodeModelInput;
