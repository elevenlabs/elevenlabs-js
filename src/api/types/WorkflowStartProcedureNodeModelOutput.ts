import * as core from '../../core';
import {
  WorkflowStartProcedureNodeModelOutputType,
  workflowStartProcedureNodeModelOutputType,
} from './WorkflowStartProcedureNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';

/**
 * Starts one procedure when the workflow reaches it.

A freeform procedure is injected and traversal continues along the node's
outgoing edges in the same turn. A structured procedure transfers into its
compiled island with this node as the return node; when it ends, the
workflow runner hosts this node and evaluates its outgoing edges.
 */
export interface WorkflowStartProcedureNodeModelOutput {
  type: 'start_procedure';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  /** ID of the procedure to start when the workflow reaches this node. */
  procedureId: string;
}
/**
 * zurg schema for the WorkflowStartProcedureNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowStartProcedureNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowStartProcedureNodeModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
  procedureId: core.serialization.property('procedure_id', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, WorkflowStartProcedureNodeModelOutput>;
export const workflowStartProcedureNodeModelOutputResponse = workflowStartProcedureNodeModelOutput;
export const workflowStartProcedureNodeModelOutputRequest = workflowStartProcedureNodeModelOutput;
