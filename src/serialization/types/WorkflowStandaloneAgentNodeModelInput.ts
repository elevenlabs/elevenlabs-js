import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStandaloneAgentNodeModelInputRequest,
  workflowStandaloneAgentNodeModelInputResponse,
} from '../../api/types/WorkflowStandaloneAgentNodeModelInput';
import type { PositionInput } from './PositionInput';

export const WorkflowStandaloneAgentNodeModelInput: core.serialization.Schema<
  WorkflowStandaloneAgentNodeModelInput.Raw,
  ElevenLabs.WorkflowStandaloneAgentNodeModelInput
> = workflowStandaloneAgentNodeModelInputResponse;

export declare namespace WorkflowStandaloneAgentNodeModelInput {
  export interface Raw {
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    agent_id?: string | null;
    branch_id?: string | null;
    node_id?: string | null;
    delay_ms?: number | null;
    transfer_message?: string | null;
    enable_transferred_agent_first_message?: boolean | null;
    preserve_client_tts_overrides?: boolean | null;
    preserve_voice_settings?: boolean | null;
  }
}
