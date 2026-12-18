import * as core from '../../core';
import {
  WorkflowUpdateStateNodeModelOutputType,
  workflowUpdateStateNodeModelOutputType,
} from './WorkflowUpdateStateNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';
import { WorkflowStateUpdateOutput, workflowStateUpdateOutput } from './WorkflowStateUpdateOutput';

export interface WorkflowUpdateStateNodeModelOutput {
  type: 'update_state';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  /** State updates applied when the workflow reaches this node. A node accepts at most 50 updates. */
  updates: WorkflowStateUpdateOutput[];
}
/**
 * zurg schema for the WorkflowUpdateStateNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowUpdateStateNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowUpdateStateNodeModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
  updates: core.serialization.list(core.serialization.lazy(() => workflowStateUpdateOutput)),
}) as unknown as core.serialization.Schema<any, WorkflowUpdateStateNodeModelOutput>;
export const workflowUpdateStateNodeModelOutputResponse = workflowUpdateStateNodeModelOutput;
export const workflowUpdateStateNodeModelOutputRequest = workflowUpdateStateNodeModelOutput;
