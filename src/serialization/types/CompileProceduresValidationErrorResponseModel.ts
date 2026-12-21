import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  compileProceduresValidationErrorResponseModelRequest,
  compileProceduresValidationErrorResponseModelResponse,
} from '../../api/types/CompileProceduresValidationErrorResponseModel';
import type { ProcedureValidationError } from './ProcedureValidationError';

export const CompileProceduresValidationErrorResponseModel: core.serialization.Schema<
  CompileProceduresValidationErrorResponseModel.Raw,
  ElevenLabs.CompileProceduresValidationErrorResponseModel
> = compileProceduresValidationErrorResponseModelResponse;

export declare namespace CompileProceduresValidationErrorResponseModel {
  export interface Raw {
    errors: Record<string, ProcedureValidationError.Raw[]>;
  }
}
