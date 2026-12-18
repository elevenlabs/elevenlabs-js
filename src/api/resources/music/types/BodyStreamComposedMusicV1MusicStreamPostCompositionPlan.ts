import * as core from '../../../../core';
import { MusicPrompt, musicPrompt } from '../../../types/MusicPrompt';
import { CompositionPlan, compositionPlan } from '../../../types/CompositionPlan';

export type BodyStreamComposedMusicV1MusicStreamPostCompositionPlan = MusicPrompt | CompositionPlan;

export const bodyStreamComposedMusicV1MusicStreamPostCompositionPlan: core.serialization.Schema<
  any,
  BodyStreamComposedMusicV1MusicStreamPostCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const bodyStreamComposedMusicV1MusicStreamPostCompositionPlanResponse =
  bodyStreamComposedMusicV1MusicStreamPostCompositionPlan;
export const bodyStreamComposedMusicV1MusicStreamPostCompositionPlanRequest =
  bodyStreamComposedMusicV1MusicStreamPostCompositionPlan;
