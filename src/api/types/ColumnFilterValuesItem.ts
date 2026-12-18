import * as core from '../../core';

export type ColumnFilterValuesItem = string | number | number | Date | boolean;

export const columnFilterValuesItem: core.serialization.Schema<any, ColumnFilterValuesItem> =
  core.serialization.undiscriminatedUnion([
    core.serialization.string(),
    core.serialization.number(),
    core.serialization.number(),
    core.serialization.date(),
    core.serialization.boolean(),
  ]);
export const columnFilterValuesItemResponse = columnFilterValuesItem;
export const columnFilterValuesItemRequest = columnFilterValuesItem;
