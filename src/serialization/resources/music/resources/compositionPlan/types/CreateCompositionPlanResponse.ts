import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createCompositionPlanResponseRequest,
  createCompositionPlanResponseResponse,
} from '../../../../../../api/resources/music/resources/compositionPlan/types/CreateCompositionPlanResponse';
import type { CompositionPlan } from '../../../../../types/CompositionPlan';
import type { MusicPrompt } from '../../../../../types/MusicPrompt';

export const CreateCompositionPlanResponse: core.serialization.Schema<
  CreateCompositionPlanResponse.Raw,
  ElevenLabs.music.compositionPlan.CreateCompositionPlanResponse
> = createCompositionPlanResponseResponse;

export declare namespace CreateCompositionPlanResponse {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}
