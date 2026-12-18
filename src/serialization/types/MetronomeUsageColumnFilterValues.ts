import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { metronomeUsageColumnFilterValuesItem } from '../../api/types/MetronomeUsageColumnFilterValuesItem';
import type { MetronomeUsageColumnFilterValuesItem } from './MetronomeUsageColumnFilterValuesItem';

export const MetronomeUsageColumnFilterValues: core.serialization.Schema<
  MetronomeUsageColumnFilterValues.Raw,
  ElevenLabs.MetronomeUsageColumnFilterValues
> = core.serialization.list(core.serialization.lazy(() => metronomeUsageColumnFilterValuesItem));

export declare namespace MetronomeUsageColumnFilterValues {
  export type Raw = MetronomeUsageColumnFilterValuesItem.Raw[];
}
