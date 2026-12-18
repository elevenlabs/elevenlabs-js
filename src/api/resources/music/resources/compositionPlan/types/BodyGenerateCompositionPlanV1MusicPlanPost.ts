import * as core from '../../../../../../core';
import {
  BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan,
  bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan,
} from './BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan';
import { MusicModelId, musicModelId } from '../../../../../types/MusicModelId';
import { BodyGenerateCompositionPlanV1MusicPlanPost } from '../client/requests/BodyGenerateCompositionPlanV1MusicPlanPost';

export type { BodyGenerateCompositionPlanV1MusicPlanPost };
/**
 * zurg schema for the BodyGenerateCompositionPlanV1MusicPlanPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyGenerateCompositionPlanV1MusicPlanPost = core.serialization.object({
  prompt: core.serialization.string(),
  musicLengthMs: core.serialization.property(
    'music_length_ms',
    core.serialization.number().optional(),
  ),
  sourceCompositionPlan: core.serialization.property(
    'source_composition_plan',
    core.serialization
      .lazy(() => bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan)
      .optional(),
  ),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => musicModelId).optional(),
  ),
});
export const bodyGenerateCompositionPlanV1MusicPlanPostResponse =
  bodyGenerateCompositionPlanV1MusicPlanPost;
export const bodyGenerateCompositionPlanV1MusicPlanPostRequest =
  bodyGenerateCompositionPlanV1MusicPlanPost;
