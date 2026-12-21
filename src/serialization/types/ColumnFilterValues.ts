import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { columnFilterValuesItem } from '../../api/types/ColumnFilterValuesItem';
import type { ColumnFilterValuesItem } from './ColumnFilterValuesItem';

export const ColumnFilterValues: core.serialization.Schema<
  ColumnFilterValues.Raw,
  ElevenLabs.ColumnFilterValues
> = core.serialization.list(core.serialization.lazy(() => columnFilterValuesItem));

export declare namespace ColumnFilterValues {
  export type Raw = ColumnFilterValuesItem.Raw[];
}
