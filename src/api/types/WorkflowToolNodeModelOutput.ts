import * as core from '../../core';
import {
  WorkflowToolNodeModelOutputType,
  workflowToolNodeModelOutputType,
} from './WorkflowToolNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';
import { WorkflowToolLocator, workflowToolLocator } from './WorkflowToolLocator';

export interface WorkflowToolNodeModelOutput {
  type: 'tool';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  /** List of tools to execute in parallel. The entire node is considered successful if all tools are executed successfully. */
  tools: WorkflowToolLocator[];
}
/**
 * zurg schema for the WorkflowToolNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowToolNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowToolNodeModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
  tools: core.serialization.list(core.serialization.lazy(() => workflowToolLocator)),
}) as unknown as core.serialization.Schema<any, WorkflowToolNodeModelOutput>;
export const workflowToolNodeModelOutputResponse = workflowToolNodeModelOutput;
export const workflowToolNodeModelOutputRequest = workflowToolNodeModelOutput;
