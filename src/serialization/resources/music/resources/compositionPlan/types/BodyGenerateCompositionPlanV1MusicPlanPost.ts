import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyGenerateCompositionPlanV1MusicPlanPostRequest,
  bodyGenerateCompositionPlanV1MusicPlanPostResponse,
} from '../../../../../../api/resources/music/resources/compositionPlan/types/BodyGenerateCompositionPlanV1MusicPlanPost';
import type { MusicModelId } from '../../../../../types/MusicModelId';
import type { BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan } from './BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan';

export const BodyGenerateCompositionPlanV1MusicPlanPost: core.serialization.Schema<
  BodyGenerateCompositionPlanV1MusicPlanPost.Raw,
  ElevenLabs.music.compositionPlan.BodyGenerateCompositionPlanV1MusicPlanPost
> = bodyGenerateCompositionPlanV1MusicPlanPostResponse as unknown as core.serialization.Schema<
  BodyGenerateCompositionPlanV1MusicPlanPost.Raw,
  ElevenLabs.music.compositionPlan.BodyGenerateCompositionPlanV1MusicPlanPost
>;

export declare namespace BodyGenerateCompositionPlanV1MusicPlanPost {
  export interface Raw {
    prompt: string;
    music_length_ms?: number | null;
    source_composition_plan?: BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan.Raw | null;
    model_id?: MusicModelId.Raw | null;
  }
}
