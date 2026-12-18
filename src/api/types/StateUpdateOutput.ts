import * as core from '../../core';
import { StateUpdateOutputType, stateUpdateOutputType } from './StateUpdateOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface StateUpdateOutput {
  type: StateUpdateOutputType;
  variableName: string;
  expression: AstNodeOutput;
  /** When false, the LLM may omit the values this update relies on. The update is then skipped, leaving the existing state untouched. */
  required: boolean;
}
/**
 * zurg schema for the StateUpdateOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const stateUpdateOutput: core.serialization.Schema<any, StateUpdateOutput> =
  core.serialization.object({
    type: core.serialization.lazy(() => stateUpdateOutputType),
    variableName: core.serialization.property('variable_name', core.serialization.string()),
    expression: core.serialization.lazy(() => astNodeOutput),
    required: core.serialization.boolean(),
  });
export const stateUpdateOutputResponse = stateUpdateOutput;
export const stateUpdateOutputRequest = stateUpdateOutput;
