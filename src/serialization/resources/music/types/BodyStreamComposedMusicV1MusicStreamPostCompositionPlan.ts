import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyStreamComposedMusicV1MusicStreamPostCompositionPlanRequest,
  bodyStreamComposedMusicV1MusicStreamPostCompositionPlanResponse,
} from '../../../../api/resources/music/types/BodyStreamComposedMusicV1MusicStreamPostCompositionPlan';
import type { CompositionPlan } from '../../../types/CompositionPlan';
import type { MusicPrompt } from '../../../types/MusicPrompt';

export const BodyStreamComposedMusicV1MusicStreamPostCompositionPlan: core.serialization.Schema<
  BodyStreamComposedMusicV1MusicStreamPostCompositionPlan.Raw,
  ElevenLabs.music.BodyStreamComposedMusicV1MusicStreamPostCompositionPlan
> = bodyStreamComposedMusicV1MusicStreamPostCompositionPlanResponse;

export declare namespace BodyStreamComposedMusicV1MusicStreamPostCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}
