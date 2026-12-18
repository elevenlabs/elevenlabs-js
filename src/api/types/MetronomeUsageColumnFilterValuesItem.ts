import * as core from '../../core';

export type MetronomeUsageColumnFilterValuesItem = string | number | number | Date | boolean;

export const metronomeUsageColumnFilterValuesItem: core.serialization.Schema<
  any,
  MetronomeUsageColumnFilterValuesItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.date(),
  core.serialization.boolean(),
]);
export const metronomeUsageColumnFilterValuesItemResponse = metronomeUsageColumnFilterValuesItem;
export const metronomeUsageColumnFilterValuesItemRequest = metronomeUsageColumnFilterValuesItem;
