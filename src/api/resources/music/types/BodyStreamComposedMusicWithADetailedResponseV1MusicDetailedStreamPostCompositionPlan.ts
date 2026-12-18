import * as core from '../../../../core';
import { MusicPrompt, musicPrompt } from '../../../types/MusicPrompt';
import { CompositionPlan, compositionPlan } from '../../../types/CompositionPlan';

export type BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan =
  | MusicPrompt
  | CompositionPlan;

export const bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan: core.serialization.Schema<
  any,
  BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanResponse =
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan;
export const composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanRequest =
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan;
