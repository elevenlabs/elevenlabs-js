import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlanRequest,
  bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlanResponse,
} from '../../../../../../api/resources/music/resources/compositionPlan/types/BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan';
import type { CompositionPlan } from '../../../../../types/CompositionPlan';
import type { MusicPrompt } from '../../../../../types/MusicPrompt';

export const BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan: core.serialization.Schema<
  BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan.Raw,
  ElevenLabs.music.compositionPlan.BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan
> = bodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlanResponse;

export declare namespace BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}
