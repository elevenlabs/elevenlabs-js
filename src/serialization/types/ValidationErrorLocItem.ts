import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  validationErrorLocItemRequest,
  validationErrorLocItemResponse,
} from '../../api/types/ValidationErrorLocItem';

export const ValidationErrorLocItem: core.serialization.Schema<
  ValidationErrorLocItem.Raw,
  ElevenLabs.ValidationErrorLocItem
> = validationErrorLocItemResponse;

export declare namespace ValidationErrorLocItem {
  export type Raw = string | number;
}
