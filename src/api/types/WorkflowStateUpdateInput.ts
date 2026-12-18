import * as core from '../../core';
import {
  WorkflowStateUpdateInputType,
  workflowStateUpdateInputType,
} from './WorkflowStateUpdateInputType';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface WorkflowStateUpdateInput {
  type?: WorkflowStateUpdateInputType;
  /** Name of the dynamic variable to assign. */
  variableName: string;
  expression: AstNodeInput;
  /** When false, the LLM may omit the values this update relies on. The update is then skipped and the variable keeps its current value. */
  required?: boolean;
}
/**
 * zurg schema for the WorkflowStateUpdateInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowStateUpdateInput: core.serialization.Schema<any, WorkflowStateUpdateInput> =
  core.serialization.object({
    type: core.serialization.lazy(() => workflowStateUpdateInputType).optional(),
    variableName: core.serialization.property('variable_name', core.serialization.string()),
    expression: core.serialization.lazy(() => astNodeInput),
    required: core.serialization.boolean().optional(),
  });
export const workflowStateUpdateInputResponse = workflowStateUpdateInput;
export const workflowStateUpdateInputRequest = workflowStateUpdateInput;
