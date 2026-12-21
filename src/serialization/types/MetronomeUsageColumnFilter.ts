import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  metronomeUsageColumnFilterRequest,
  metronomeUsageColumnFilterResponse,
} from '../../api/types/MetronomeUsageColumnFilter';
import type { MetronomeUsageColumnFilterColumn } from './MetronomeUsageColumnFilterColumn';
import type { MetronomeUsageColumnFilterOperation } from './MetronomeUsageColumnFilterOperation';
import type { MetronomeUsageColumnFilterValuesItem } from './MetronomeUsageColumnFilterValuesItem';

export const MetronomeUsageColumnFilter: core.serialization.Schema<
  MetronomeUsageColumnFilter.Raw,
  ElevenLabs.MetronomeUsageColumnFilter
> = metronomeUsageColumnFilterResponse;

export declare namespace MetronomeUsageColumnFilter {
  export interface Raw {
    column: MetronomeUsageColumnFilterColumn.Raw;
    operation: MetronomeUsageColumnFilterOperation.Raw;
    values: MetronomeUsageColumnFilterValuesItem.Raw[];
  }
}
