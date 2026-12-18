import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { columnFilterRequest, columnFilterResponse } from '../../api/types/ColumnFilter';
import type { ColumnFilterOperation } from './ColumnFilterOperation';
import type { ColumnFilterValuesItem } from './ColumnFilterValuesItem';

export const ColumnFilter: core.serialization.Schema<ColumnFilter.Raw, ElevenLabs.ColumnFilter> =
  columnFilterResponse;

export declare namespace ColumnFilter {
  export interface Raw {
    column: string;
    operation: ColumnFilterOperation.Raw;
    values: ColumnFilterValuesItem.Raw[];
  }
}
