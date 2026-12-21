import * as core from '../../core';
import {
  WorkflowEdgeModelOutputForwardCondition,
  workflowEdgeModelOutputForwardCondition,
} from './WorkflowEdgeModelOutputForwardCondition';
import {
  WorkflowEdgeModelOutputBackwardCondition,
  workflowEdgeModelOutputBackwardCondition,
} from './WorkflowEdgeModelOutputBackwardCondition';
import { PositionOutput, positionOutput } from './PositionOutput';

export interface WorkflowEdgeModelOutput {
  /** ID of the source node. */
  source: string;
  /** ID of the target node. */
  target: string;
  /** Condition that must be met for the edge to be traversed in the forward direction (source to target). */
  forwardCondition?: WorkflowEdgeModelOutputForwardCondition;
  /** Condition that must be met for the edge to be traversed in the backward direction (target to source). */
  backwardCondition?: WorkflowEdgeModelOutputBackwardCondition;
  /** Points the edge is routed through between its source and target, in order. Layout only, no effect on execution. */
  reroutes: PositionOutput[];
}
/**
 * zurg schema for the WorkflowEdgeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowEdgeModelOutput: core.serialization.Schema<any, WorkflowEdgeModelOutput> =
  core.serialization.object({
    source: core.serialization.string(),
    target: core.serialization.string(),
    forwardCondition: core.serialization.property(
      'forward_condition',
      core.serialization.lazy(() => workflowEdgeModelOutputForwardCondition).optional(),
    ),
    backwardCondition: core.serialization.property(
      'backward_condition',
      core.serialization.lazy(() => workflowEdgeModelOutputBackwardCondition).optional(),
    ),
    reroutes: core.serialization.list(core.serialization.lazy(() => positionOutput)),
  });
export const workflowEdgeModelOutputResponse = workflowEdgeModelOutput;
export const workflowEdgeModelOutputRequest = workflowEdgeModelOutput;
