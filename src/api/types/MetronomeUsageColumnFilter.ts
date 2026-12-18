import * as core from '../../core';
import {
  MetronomeUsageColumnFilterColumn,
  metronomeUsageColumnFilterColumn,
} from './MetronomeUsageColumnFilterColumn';
import {
  MetronomeUsageColumnFilterOperation,
  metronomeUsageColumnFilterOperation,
} from './MetronomeUsageColumnFilterOperation';
import {
  MetronomeUsageColumnFilterValuesItem,
  metronomeUsageColumnFilterValuesItem,
} from './MetronomeUsageColumnFilterValuesItem';

export interface MetronomeUsageColumnFilter {
  column: MetronomeUsageColumnFilterColumn;
  operation: MetronomeUsageColumnFilterOperation;
  values: MetronomeUsageColumnFilterValuesItem[];
}
/**
 * zurg schema for the MetronomeUsageColumnFilter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const metronomeUsageColumnFilter: core.serialization.Schema<
  any,
  MetronomeUsageColumnFilter
> = core.serialization.object({
  column: core.serialization.lazy(() => metronomeUsageColumnFilterColumn),
  operation: core.serialization.lazy(() => metronomeUsageColumnFilterOperation),
  values: core.serialization.list(
    core.serialization.lazy(() => metronomeUsageColumnFilterValuesItem),
  ),
});
export const metronomeUsageColumnFilterResponse = metronomeUsageColumnFilter;
export const metronomeUsageColumnFilterRequest = metronomeUsageColumnFilter;
