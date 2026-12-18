import * as core from '../../core';
import {
  WorkflowStartNodeModelOutputType,
  workflowStartNodeModelOutputType,
} from './WorkflowStartNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';

export interface WorkflowStartNodeModelOutput {
  type: 'start';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
}
/**
 * zurg schema for the WorkflowStartNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowStartNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowStartNodeModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
}) as unknown as core.serialization.Schema<any, WorkflowStartNodeModelOutput>;
export const workflowStartNodeModelOutputResponse = workflowStartNodeModelOutput;
export const workflowStartNodeModelOutputRequest = workflowStartNodeModelOutput;
