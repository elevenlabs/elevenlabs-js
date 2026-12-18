import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureValidationErrorRequest,
  procedureValidationErrorResponse,
} from '../../api/types/ProcedureValidationError';

export const ProcedureValidationError: core.serialization.Schema<
  ProcedureValidationError.Raw,
  ElevenLabs.ProcedureValidationError
> = procedureValidationErrorResponse;

export declare namespace ProcedureValidationError {
  export interface Raw {
    path: string;
    message: string;
  }
}
