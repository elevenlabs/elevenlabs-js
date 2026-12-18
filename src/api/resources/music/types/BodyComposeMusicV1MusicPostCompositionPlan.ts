import * as core from '../../../../core';
import { MusicPrompt, musicPrompt } from '../../../types/MusicPrompt';
import { CompositionPlan, compositionPlan } from '../../../types/CompositionPlan';

export type BodyComposeMusicV1MusicPostCompositionPlan = MusicPrompt | CompositionPlan;

export const bodyComposeMusicV1MusicPostCompositionPlan: core.serialization.Schema<
  any,
  BodyComposeMusicV1MusicPostCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const bodyComposeMusicV1MusicPostCompositionPlanResponse =
  bodyComposeMusicV1MusicPostCompositionPlan;
export const bodyComposeMusicV1MusicPostCompositionPlanRequest =
  bodyComposeMusicV1MusicPostCompositionPlan;
