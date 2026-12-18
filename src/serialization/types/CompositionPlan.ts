import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { compositionPlanRequest, compositionPlanResponse } from '../../api/types/CompositionPlan';
import type { CompositionPlanChunksItem } from './CompositionPlanChunksItem';

export const CompositionPlan: core.serialization.Schema<
  CompositionPlan.Raw,
  ElevenLabs.CompositionPlan
> = compositionPlanResponse;

export declare namespace CompositionPlan {
  export interface Raw {
    chunks: CompositionPlanChunksItem.Raw[];
  }
}
