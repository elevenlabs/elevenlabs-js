import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStandaloneAgentNodeModelOutputRequest,
  workflowStandaloneAgentNodeModelOutputResponse,
} from '../../api/types/WorkflowStandaloneAgentNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowStandaloneAgentNodeModelOutputType } from './WorkflowStandaloneAgentNodeModelOutputType';

export const WorkflowStandaloneAgentNodeModelOutput: core.serialization.Schema<
  WorkflowStandaloneAgentNodeModelOutput.Raw,
  ElevenLabs.WorkflowStandaloneAgentNodeModelOutput
> = workflowStandaloneAgentNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowStandaloneAgentNodeModelOutput.Raw,
  ElevenLabs.WorkflowStandaloneAgentNodeModelOutput
>;

export declare namespace WorkflowStandaloneAgentNodeModelOutput {
  export interface Raw {
    type: WorkflowStandaloneAgentNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    agent_id: string | null;
    branch_id: string | null;
    node_id: string | null;
    delay_ms: number;
    transfer_message: string | null;
    enable_transferred_agent_first_message: boolean;
    preserve_client_tts_overrides: boolean;
    preserve_voice_settings: boolean;
  }
}
