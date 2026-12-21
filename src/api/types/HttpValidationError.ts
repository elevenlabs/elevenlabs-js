import * as core from '../../core';
import { ValidationError, validationError } from './ValidationError';

export interface HttpValidationError {
  detail?: ValidationError[];
}

export const httpValidationError: core.serialization.Schema<any, HttpValidationError> =
  core.serialization.object({
    detail: core.serialization.list(core.serialization.lazy(() => validationError)).optional(),
  });
export const httpValidationErrorResponse = httpValidationError;
export const httpValidationErrorRequest = httpValidationError;
