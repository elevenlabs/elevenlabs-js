import * as core from '../../core';
import { CompositionPlanChunksItem, compositionPlanChunksItem } from './CompositionPlanChunksItem';

/**
 * Composition plan for the `music_v2` and `music_v2_5` models. Using this field with any other model will result in an error.
 */
export interface CompositionPlan {
  /** The chunks that make up the generation. */
  chunks: CompositionPlanChunksItem[];
}
/**
 * zurg schema for the CompositionPlan model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const compositionPlan: core.serialization.Schema<any, CompositionPlan> =
  core.serialization.object({
    chunks: core.serialization.list(core.serialization.lazy(() => compositionPlanChunksItem)),
  });
export const compositionPlanResponse = compositionPlan;
export const compositionPlanRequest = compositionPlan;
