import * as core from '../../core';
import { PositionInput, positionInput } from './PositionInput';
import { WorkflowToolLocator, workflowToolLocator } from './WorkflowToolLocator';

export interface WorkflowToolNodeModelInput {
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position?: PositionInput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder?: string[];
  /** List of tools to execute in parallel. The entire node is considered successful if all tools are executed successfully. */
  tools?: WorkflowToolLocator[];
}
/**
 * zurg schema for the WorkflowToolNodeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowToolNodeModelInput: core.serialization.Schema<
  any,
  WorkflowToolNodeModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionInput).optional(),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  tools: core.serialization.list(core.serialization.lazy(() => workflowToolLocator)).optional(),
});
export const workflowToolNodeModelInputResponse = workflowToolNodeModelInput;
export const workflowToolNodeModelInputRequest = workflowToolNodeModelInput;
