import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface WorkflowExpressionConditionModelInput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  expression: AstNodeInput;
}
/**
 * zurg schema for the WorkflowExpressionConditionModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowExpressionConditionModelInput: core.serialization.Schema<
  any,
  WorkflowExpressionConditionModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  expression: core.serialization.lazy(() => astNodeInput),
});
export const workflowExpressionConditionModelInputResponse = workflowExpressionConditionModelInput;
export const workflowExpressionConditionModelInputRequest = workflowExpressionConditionModelInput;
