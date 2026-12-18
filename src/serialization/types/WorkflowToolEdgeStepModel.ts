import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolEdgeStepModelRequest,
  workflowToolEdgeStepModelResponse,
} from '../../api/types/WorkflowToolEdgeStepModel';

export const WorkflowToolEdgeStepModel: core.serialization.Schema<
  WorkflowToolEdgeStepModel.Raw,
  ElevenLabs.WorkflowToolEdgeStepModel
> = workflowToolEdgeStepModelResponse;

export declare namespace WorkflowToolEdgeStepModel {
  export interface Raw {
    step_latency_secs: number;
    edge_id: string;
    target_node_id: string;
  }
}
