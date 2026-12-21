import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentWorkflowResponseModelRequest,
  agentWorkflowResponseModelResponse,
} from '../../api/types/AgentWorkflowResponseModel';
import type { AgentWorkflowResponseModelNodesValue } from './AgentWorkflowResponseModelNodesValue';
import type { WorkflowEdgeModelOutput } from './WorkflowEdgeModelOutput';

export const AgentWorkflowResponseModel: core.serialization.Schema<
  AgentWorkflowResponseModel.Raw,
  ElevenLabs.AgentWorkflowResponseModel
> = agentWorkflowResponseModelResponse;

export declare namespace AgentWorkflowResponseModel {
  export interface Raw {
    edges: Record<string, WorkflowEdgeModelOutput.Raw>;
    nodes: Record<string, AgentWorkflowResponseModelNodesValue.Raw>;
    prevent_subagent_loops: boolean;
  }
}
