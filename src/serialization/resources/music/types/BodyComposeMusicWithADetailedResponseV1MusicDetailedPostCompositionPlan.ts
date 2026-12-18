import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlanRequest,
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlanResponse,
} from '../../../../api/resources/music/types/BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan';
import type { CompositionPlan } from '../../../types/CompositionPlan';
import type { MusicPrompt } from '../../../types/MusicPrompt';

export const BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan: core.serialization.Schema<
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan.Raw,
  ElevenLabs.music.BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan
> = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlanResponse;

export declare namespace BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}
