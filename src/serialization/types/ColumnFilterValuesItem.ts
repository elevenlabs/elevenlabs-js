import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  columnFilterValuesItemRequest,
  columnFilterValuesItemResponse,
} from '../../api/types/ColumnFilterValuesItem';

export const ColumnFilterValuesItem: core.serialization.Schema<
  ColumnFilterValuesItem.Raw,
  ElevenLabs.ColumnFilterValuesItem
> = columnFilterValuesItemResponse;

export declare namespace ColumnFilterValuesItem {
  export type Raw = string | number | number | string | boolean;
}
