import * as core from '../../core';
import { ColumnFilterOperation, columnFilterOperation } from './ColumnFilterOperation';
import { ColumnFilterValuesItem, columnFilterValuesItem } from './ColumnFilterValuesItem';

export interface ColumnFilter {
  column: string;
  operation: ColumnFilterOperation;
  values: ColumnFilterValuesItem[];
}
/**
 * zurg schema for the ColumnFilter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const columnFilter: core.serialization.Schema<any, ColumnFilter> = core.serialization.object(
  {
    column: core.serialization.string(),
    operation: core.serialization.lazy(() => columnFilterOperation),
    values: core.serialization.list(core.serialization.lazy(() => columnFilterValuesItem)),
  },
);
export const columnFilterResponse = columnFilter;
export const columnFilterRequest = columnFilter;
