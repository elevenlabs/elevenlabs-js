import * as core from '../../core';
import { MusicPrompt, musicPrompt } from './MusicPrompt';
import { CompositionPlan, compositionPlan } from './CompositionPlan';

/**
 * The composition plan used to generate the song
 */
export type DetailedMusicResponseCompositionPlan = MusicPrompt | CompositionPlan;

export const detailedMusicResponseCompositionPlan: core.serialization.Schema<
  any,
  DetailedMusicResponseCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const detailedMusicResponseCompositionPlanResponse = detailedMusicResponseCompositionPlan;
export const detailedMusicResponseCompositionPlanRequest = detailedMusicResponseCompositionPlan;
