import * as core from '../../core';
import { ProcedureValidationError, procedureValidationError } from './ProcedureValidationError';

export interface CompileProceduresValidationErrorResponseModel {
  errors: Record<string, ProcedureValidationError[]>;
}

export const compileProceduresValidationErrorResponseModel: core.serialization.Schema<
  any,
  CompileProceduresValidationErrorResponseModel
> = core.serialization.object({
  errors: core.serialization.record(
    core.serialization.string(),
    core.serialization.list(core.serialization.lazy(() => procedureValidationError)),
  ),
});
export const compileProceduresValidationErrorResponseModelResponse =
  compileProceduresValidationErrorResponseModel;
export const compileProceduresValidationErrorResponseModelRequest =
  compileProceduresValidationErrorResponseModel;
