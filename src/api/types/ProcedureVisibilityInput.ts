import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface ProcedureVisibilityInput {
  expression: AstNodeInput;
}
/**
 * zurg schema for the ProcedureVisibilityInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureVisibilityInput: core.serialization.Schema<any, ProcedureVisibilityInput> =
  core.serialization.object({
    expression: core.serialization.lazy(() => astNodeInput),
  });
export const procedureVisibilityInputResponse = procedureVisibilityInput;
export const procedureVisibilityInputRequest = procedureVisibilityInput;
