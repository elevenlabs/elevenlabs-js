import * as core from '../../core';
import { ValidationErrorLocItem, validationErrorLocItem } from './ValidationErrorLocItem';

export interface ValidationError {
  loc: ValidationErrorLocItem[];
  msg: string;
  type: string;
}
/**
 * zurg schema for the ValidationError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const validationError: core.serialization.Schema<any, ValidationError> =
  core.serialization.object({
    loc: core.serialization.list(core.serialization.lazy(() => validationErrorLocItem)),
    msg: core.serialization.string(),
    type: core.serialization.string(),
  });
export const validationErrorResponse = validationError;
export const validationErrorRequest = validationError;
