import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { validationErrorRequest, validationErrorResponse } from '../../api/types/ValidationError';
import type { ValidationErrorLocItem } from './ValidationErrorLocItem';

export const ValidationError: core.serialization.Schema<
  ValidationError.Raw,
  ElevenLabs.ValidationError
> = validationErrorResponse;

export declare namespace ValidationError {
  export interface Raw {
    loc: ValidationErrorLocItem.Raw[];
    msg: string;
    type: string;
  }
}
