import * as core from '../../../../../../core';
import { MusicPrompt, musicPrompt } from '../../../../../types/MusicPrompt';
import { CompositionPlan, compositionPlan } from '../../../../../types/CompositionPlan';

/**
 * An optional composition plan to use as a source for the new composition plan.
 */
export type BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan =
  | MusicPrompt
  | CompositionPlan;

export const bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan: core.serialization.Schema<
  any,
  BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlanResponse =
  bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan;
export const bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlanRequest =
  bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan;
