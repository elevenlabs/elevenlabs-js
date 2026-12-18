import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { getSharedVoicesRequestSort } from '../../../../api/resources/voices/types/GetSharedVoicesRequestSort';

export const GetSharedVoicesRequestSort: core.serialization.Schema<
  GetSharedVoicesRequestSort.Raw,
  ElevenLabs.voices.GetSharedVoicesRequestSort
> = getSharedVoicesRequestSort;

export declare namespace GetSharedVoicesRequestSort {
  export type Raw = 'created_date' | 'usage_character_count_1y' | 'trending' | 'cloned_by_count';
}
