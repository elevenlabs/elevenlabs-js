import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { validationErrorLocItem } from '../../api/types/ValidationErrorLocItem';
import type { ValidationErrorLocItem } from './ValidationErrorLocItem';

export const ValidationErrorLoc: core.serialization.Schema<
  ValidationErrorLoc.Raw,
  ElevenLabs.ValidationErrorLoc
> = core.serialization.list(core.serialization.lazy(() => validationErrorLocItem));

export declare namespace ValidationErrorLoc {
  export type Raw = ValidationErrorLocItem.Raw[];
}
