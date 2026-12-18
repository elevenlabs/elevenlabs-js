import * as core from '../../core';
import { MusicPrompt, musicPrompt } from './MusicPrompt';
import { CompositionPlan, compositionPlan } from './CompositionPlan';

/**
 * The composition plan extracted from the uploaded song. Only present if `extract_composition_plan` was provided in the request body.
 */
export type MusicUploadResponseCompositionPlan = MusicPrompt | CompositionPlan;

export const musicUploadResponseCompositionPlan: core.serialization.Schema<
  any,
  MusicUploadResponseCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const musicUploadResponseCompositionPlanResponse = musicUploadResponseCompositionPlan;
export const musicUploadResponseCompositionPlanRequest = musicUploadResponseCompositionPlan;
