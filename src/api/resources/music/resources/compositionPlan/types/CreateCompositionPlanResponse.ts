import * as core from '../../../../../../core';
import { MusicPrompt, musicPrompt } from '../../../../../types/MusicPrompt';
import { CompositionPlan, compositionPlan } from '../../../../../types/CompositionPlan';

export type CreateCompositionPlanResponse = MusicPrompt | CompositionPlan;

export const createCompositionPlanResponse: core.serialization.Schema<
  any,
  CreateCompositionPlanResponse
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => musicPrompt),
  core.serialization.lazy(() => compositionPlan),
]);
export const createCompositionPlanResponseResponse = createCompositionPlanResponse;
export const createCompositionPlanResponseRequest = createCompositionPlanResponse;
