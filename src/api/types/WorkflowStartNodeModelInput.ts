import * as core from '../../core';
import { PositionInput, positionInput } from './PositionInput';

export interface WorkflowStartNodeModelInput {
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position?: PositionInput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder?: string[];
}
/**
 * zurg schema for the WorkflowStartNodeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowStartNodeModelInput: core.serialization.Schema<
  any,
  WorkflowStartNodeModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionInput).optional(),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const workflowStartNodeModelInputResponse = workflowStartNodeModelInput;
export const workflowStartNodeModelInputRequest = workflowStartNodeModelInput;
