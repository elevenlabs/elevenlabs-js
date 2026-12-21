import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  metronomeUsageColumnFilterValuesItemRequest,
  metronomeUsageColumnFilterValuesItemResponse,
} from '../../api/types/MetronomeUsageColumnFilterValuesItem';

export const MetronomeUsageColumnFilterValuesItem: core.serialization.Schema<
  MetronomeUsageColumnFilterValuesItem.Raw,
  ElevenLabs.MetronomeUsageColumnFilterValuesItem
> = metronomeUsageColumnFilterValuesItemResponse;

export declare namespace MetronomeUsageColumnFilterValuesItem {
  export type Raw = string | number | number | string | boolean;
}
