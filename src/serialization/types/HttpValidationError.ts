import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  httpValidationErrorRequest,
  httpValidationErrorResponse,
} from '../../api/types/HttpValidationError';
import type { ValidationError } from './ValidationError';

export const HttpValidationError: core.serialization.Schema<
  HttpValidationError.Raw,
  ElevenLabs.HttpValidationError
> = httpValidationErrorResponse;

export declare namespace HttpValidationError {
  export interface Raw {
    detail?: ValidationError.Raw[] | null;
  }
}
