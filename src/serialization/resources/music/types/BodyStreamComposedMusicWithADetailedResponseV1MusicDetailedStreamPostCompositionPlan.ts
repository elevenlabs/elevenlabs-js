import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanRequest,
  composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanResponse,
} from '../../../../api/resources/music/types/BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan';
import type { CompositionPlan } from '../../../types/CompositionPlan';
import type { MusicPrompt } from '../../../types/MusicPrompt';

export const BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan: core.serialization.Schema<
  BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan.Raw,
  ElevenLabs.music.BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan
> = composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanResponse;

export declare namespace BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}
