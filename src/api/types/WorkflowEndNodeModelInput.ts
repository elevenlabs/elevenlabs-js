import * as core from '../../core';
import { PositionInput, positionInput } from './PositionInput';
import { WorkflowEndNodeOutcome, workflowEndNodeOutcome } from './WorkflowEndNodeOutcome';

export interface WorkflowEndNodeModelInput {
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position?: PositionInput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder?: string[];
  /** Whether reaching an End node completes successfully or fails. */
  outcome?: WorkflowEndNodeOutcome;
}
/**
 * zurg schema for the WorkflowEndNodeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowEndNodeModelInput: core.serialization.Schema<any, WorkflowEndNodeModelInput> =
  core.serialization.object({
    label: core.serialization.string().optional(),
    position: core.serialization.lazy(() => positionInput).optional(),
    edgeOrder: core.serialization.property(
      'edge_order',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    outcome: core.serialization.lazy(() => workflowEndNodeOutcome).optional(),
  });
export const workflowEndNodeModelInputResponse = workflowEndNodeModelInput;
export const workflowEndNodeModelInputRequest = workflowEndNodeModelInput;
