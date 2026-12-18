import * as core from '../../core';
import { StateUpdateInputType, stateUpdateInputType } from './StateUpdateInputType';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface StateUpdateInput {
  type?: StateUpdateInputType;
  variableName: string;
  expression: AstNodeInput;
  /** When false, the LLM may omit the values this update relies on. The update is then skipped, leaving the existing state untouched. */
  required?: boolean;
}
/**
 * zurg schema for the StateUpdateInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const stateUpdateInput: core.serialization.Schema<any, StateUpdateInput> =
  core.serialization.object({
    type: core.serialization.lazy(() => stateUpdateInputType).optional(),
    variableName: core.serialization.property('variable_name', core.serialization.string()),
    expression: core.serialization.lazy(() => astNodeInput),
    required: core.serialization.boolean().optional(),
  });
export const stateUpdateInputResponse = stateUpdateInput;
export const stateUpdateInputRequest = stateUpdateInput;
