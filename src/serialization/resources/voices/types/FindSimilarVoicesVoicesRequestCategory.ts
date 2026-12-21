import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { findSimilarVoicesVoicesRequestCategory } from '../../../../api/resources/voices/types/FindSimilarVoicesVoicesRequestCategory';

export const FindSimilarVoicesVoicesRequestCategory: core.serialization.Schema<
  FindSimilarVoicesVoicesRequestCategory.Raw,
  ElevenLabs.voices.FindSimilarVoicesVoicesRequestCategory
> = findSimilarVoicesVoicesRequestCategory;

export declare namespace FindSimilarVoicesVoicesRequestCategory {
  export type Raw = 'professional' | 'famous' | 'high_quality';
}
