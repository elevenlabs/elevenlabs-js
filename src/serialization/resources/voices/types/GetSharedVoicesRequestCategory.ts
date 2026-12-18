import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { getSharedVoicesRequestCategory } from '../../../../api/resources/voices/types/GetSharedVoicesRequestCategory';

export const GetSharedVoicesRequestCategory: core.serialization.Schema<
  GetSharedVoicesRequestCategory.Raw,
  ElevenLabs.voices.GetSharedVoicesRequestCategory
> = getSharedVoicesRequestCategory;

export declare namespace GetSharedVoicesRequestCategory {
  export type Raw = 'professional' | 'famous' | 'high_quality';
}
