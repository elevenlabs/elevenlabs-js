import * as core from '../../core';
import {
  WorkflowExpressionConditionModelOutputType,
  workflowExpressionConditionModelOutputType,
} from './WorkflowExpressionConditionModelOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface WorkflowExpressionConditionModelOutput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  type: 'expression';
  expression: AstNodeOutput;
}
/**
 * zurg schema for the WorkflowExpressionConditionModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowExpressionConditionModelOutput: core.serialization.Schema<
  any,
  WorkflowExpressionConditionModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  expression: core.serialization.lazy(() => astNodeOutput),
}) as unknown as core.serialization.Schema<any, WorkflowExpressionConditionModelOutput>;
export const workflowExpressionConditionModelOutputResponse =
  workflowExpressionConditionModelOutput;
export const workflowExpressionConditionModelOutputRequest = workflowExpressionConditionModelOutput;
