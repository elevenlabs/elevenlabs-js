import * as core from '../../../../core';
import { MusicPrompt, musicPrompt } from '../../../types/MusicPrompt';
import { CompositionPlan, compositionPlan } from '../../../types/CompositionPlan';

export type BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan =
  | MusicPrompt
  | CompositionPlan;

export const bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan: core.serialization.Schema<
  any,
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlanResponse =
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan;
export const bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlanRequest =
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan;
