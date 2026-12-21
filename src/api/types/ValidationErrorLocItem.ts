import * as core from '../../core';

export type ValidationErrorLocItem = string | number;

export const validationErrorLocItem: core.serialization.Schema<any, ValidationErrorLocItem> =
  core.serialization.undiscriminatedUnion([
    core.serialization.string(),
    core.serialization.number(),
  ]);
export const validationErrorLocItemResponse = validationErrorLocItem;
export const validationErrorLocItemRequest = validationErrorLocItem;
