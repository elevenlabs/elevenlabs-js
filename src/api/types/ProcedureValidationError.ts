import * as core from '../../core';

export interface ProcedureValidationError {
  /** JSON path to the error, e.g. 'trigger', 'steps[0].instruction' */
  path: string;
  /** Human-readable error message */
  message: string;
}
/**
 * zurg schema for the ProcedureValidationError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureValidationError: core.serialization.Schema<any, ProcedureValidationError> =
  core.serialization.object({
    path: core.serialization.string(),
    message: core.serialization.string(),
  });
export const procedureValidationErrorResponse = procedureValidationError;
export const procedureValidationErrorRequest = procedureValidationError;
