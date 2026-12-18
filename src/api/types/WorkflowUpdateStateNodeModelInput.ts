import * as core from '../../core';
import { PositionInput, positionInput } from './PositionInput';
import { WorkflowStateUpdateInput, workflowStateUpdateInput } from './WorkflowStateUpdateInput';

export interface WorkflowUpdateStateNodeModelInput {
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position?: PositionInput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder?: string[];
  /** State updates applied when the workflow reaches this node. A node accepts at most 50 updates. */
  updates: WorkflowStateUpdateInput[];
}
/**
 * zurg schema for the WorkflowUpdateStateNodeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowUpdateStateNodeModelInput: core.serialization.Schema<
  any,
  WorkflowUpdateStateNodeModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionInput).optional(),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  updates: core.serialization.list(core.serialization.lazy(() => workflowStateUpdateInput)),
});
export const workflowUpdateStateNodeModelInputResponse = workflowUpdateStateNodeModelInput;
export const workflowUpdateStateNodeModelInputRequest = workflowUpdateStateNodeModelInput;
