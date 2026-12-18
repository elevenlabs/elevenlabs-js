import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentTransferInputRequest,
  agentTransferInputResponse,
} from '../../api/types/AgentTransferInput';

export const AgentTransferInput: core.serialization.Schema<
  AgentTransferInput.Raw,
  ElevenLabs.AgentTransferInput
> = agentTransferInputResponse;

export declare namespace AgentTransferInput {
  export interface Raw {
    agent_id?: string | null;
    branch_id?: string | null;
    node_id?: string | null;
    condition: string;
    delay_ms?: number | null;
    transfer_message?: string | null;
    enable_transferred_agent_first_message?: boolean | null;
    is_workflow_node_transfer?: boolean | null;
    preserve_client_tts_overrides?: boolean | null;
    preserve_voice_settings?: boolean | null;
  }
}
