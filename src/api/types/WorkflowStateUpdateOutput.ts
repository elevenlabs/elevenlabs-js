import * as core from '../../core';
import {
  WorkflowStateUpdateOutputType,
  workflowStateUpdateOutputType,
} from './WorkflowStateUpdateOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface WorkflowStateUpdateOutput {
  type: WorkflowStateUpdateOutputType;
  /** Name of the dynamic variable to assign. */
  variableName: string;
  expression: AstNodeOutput;
  /** When false, the LLM may omit the values this update relies on. The update is then skipped and the variable keeps its current value. */
  required: boolean;
}
/**
 * zurg schema for the WorkflowStateUpdateOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowStateUpdateOutput: core.serialization.Schema<any, WorkflowStateUpdateOutput> =
  core.serialization.object({
    type: core.serialization.lazy(() => workflowStateUpdateOutputType),
    variableName: core.serialization.property('variable_name', core.serialization.string()),
    expression: core.serialization.lazy(() => astNodeOutput),
    required: core.serialization.boolean(),
  });
export const workflowStateUpdateOutputResponse = workflowStateUpdateOutput;
export const workflowStateUpdateOutputRequest = workflowStateUpdateOutput;
