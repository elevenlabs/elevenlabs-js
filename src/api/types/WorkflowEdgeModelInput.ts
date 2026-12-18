import * as core from '../../core';
import {
  WorkflowEdgeModelInputForwardCondition,
  workflowEdgeModelInputForwardCondition,
} from './WorkflowEdgeModelInputForwardCondition';
import {
  WorkflowEdgeModelInputBackwardCondition,
  workflowEdgeModelInputBackwardCondition,
} from './WorkflowEdgeModelInputBackwardCondition';
import { PositionInput, positionInput } from './PositionInput';

export interface WorkflowEdgeModelInput {
  /** ID of the source node. */
  source: string;
  /** ID of the target node. */
  target: string;
  /** Condition that must be met for the edge to be traversed in the forward direction (source to target). */
  forwardCondition?: WorkflowEdgeModelInputForwardCondition;
  /** Condition that must be met for the edge to be traversed in the backward direction (target to source). */
  backwardCondition?: WorkflowEdgeModelInputBackwardCondition;
  /** Points the edge is routed through between its source and target, in order. Layout only, no effect on execution. */
  reroutes?: PositionInput[];
}
/**
 * zurg schema for the WorkflowEdgeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowEdgeModelInput: core.serialization.Schema<any, WorkflowEdgeModelInput> =
  core.serialization.object({
    source: core.serialization.string(),
    target: core.serialization.string(),
    forwardCondition: core.serialization.property(
      'forward_condition',
      core.serialization.lazy(() => workflowEdgeModelInputForwardCondition).optional(),
    ),
    backwardCondition: core.serialization.property(
      'backward_condition',
      core.serialization.lazy(() => workflowEdgeModelInputBackwardCondition).optional(),
    ),
    reroutes: core.serialization.list(core.serialization.lazy(() => positionInput)).optional(),
  });
export const workflowEdgeModelInputResponse = workflowEdgeModelInput;
export const workflowEdgeModelInputRequest = workflowEdgeModelInput;
