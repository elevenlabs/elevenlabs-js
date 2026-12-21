import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEdgeModelInputRequest,
  workflowEdgeModelInputResponse,
} from '../../api/types/WorkflowEdgeModelInput';
import type { PositionInput } from './PositionInput';
import type { WorkflowEdgeModelInputBackwardCondition } from './WorkflowEdgeModelInputBackwardCondition';
import type { WorkflowEdgeModelInputForwardCondition } from './WorkflowEdgeModelInputForwardCondition';

export const WorkflowEdgeModelInput: core.serialization.Schema<
  WorkflowEdgeModelInput.Raw,
  ElevenLabs.WorkflowEdgeModelInput
> = workflowEdgeModelInputResponse;

export declare namespace WorkflowEdgeModelInput {
  export interface Raw {
    source: string;
    target: string;
    forward_condition?: WorkflowEdgeModelInputForwardCondition.Raw | null;
    backward_condition?: WorkflowEdgeModelInputBackwardCondition.Raw | null;
    reroutes?: PositionInput.Raw[] | null;
  }
}
