import * as core from '../../core';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface ProcedureVisibilityOutput {
  expression: AstNodeOutput;
}
/**
 * zurg schema for the ProcedureVisibilityOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureVisibilityOutput: core.serialization.Schema<any, ProcedureVisibilityOutput> =
  core.serialization.object({
    expression: core.serialization.lazy(() => astNodeOutput),
  });
export const procedureVisibilityOutputResponse = procedureVisibilityOutput;
export const procedureVisibilityOutputRequest = procedureVisibilityOutput;
