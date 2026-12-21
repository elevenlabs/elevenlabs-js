import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentWorkflowRequestModelRequest,
  agentWorkflowRequestModelResponse,
} from '../../api/types/AgentWorkflowRequestModel';
import type { AgentWorkflowRequestModelNodesValue } from './AgentWorkflowRequestModelNodesValue';
import type { WorkflowEdgeModelInput } from './WorkflowEdgeModelInput';

export const AgentWorkflowRequestModel: core.serialization.Schema<
  AgentWorkflowRequestModel.Raw,
  ElevenLabs.AgentWorkflowRequestModel
> = agentWorkflowRequestModelResponse;

export declare namespace AgentWorkflowRequestModel {
  export interface Raw {
    edges?: Record<string, WorkflowEdgeModelInput.Raw> | null;
    nodes?: Record<string, AgentWorkflowRequestModelNodesValue.Raw> | null;
    prevent_subagent_loops?: boolean | null;
  }
}
