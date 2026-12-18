import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEdgeModelOutputRequest,
  workflowEdgeModelOutputResponse,
} from '../../api/types/WorkflowEdgeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowEdgeModelOutputBackwardCondition } from './WorkflowEdgeModelOutputBackwardCondition';
import type { WorkflowEdgeModelOutputForwardCondition } from './WorkflowEdgeModelOutputForwardCondition';

export const WorkflowEdgeModelOutput: core.serialization.Schema<
  WorkflowEdgeModelOutput.Raw,
  ElevenLabs.WorkflowEdgeModelOutput
> = workflowEdgeModelOutputResponse;

export declare namespace WorkflowEdgeModelOutput {
  export interface Raw {
    source: string;
    target: string;
    forward_condition: WorkflowEdgeModelOutputForwardCondition.Raw | null;
    backward_condition: WorkflowEdgeModelOutputBackwardCondition.Raw | null;
    reroutes: PositionOutput.Raw[];
  }
}
