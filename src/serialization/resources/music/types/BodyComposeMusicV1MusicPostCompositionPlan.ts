import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyComposeMusicV1MusicPostCompositionPlanRequest,
  bodyComposeMusicV1MusicPostCompositionPlanResponse,
} from '../../../../api/resources/music/types/BodyComposeMusicV1MusicPostCompositionPlan';
import type { CompositionPlan } from '../../../types/CompositionPlan';
import type { MusicPrompt } from '../../../types/MusicPrompt';

export const BodyComposeMusicV1MusicPostCompositionPlan: core.serialization.Schema<
  BodyComposeMusicV1MusicPostCompositionPlan.Raw,
  ElevenLabs.music.BodyComposeMusicV1MusicPostCompositionPlan
> = bodyComposeMusicV1MusicPostCompositionPlanResponse;

export declare namespace BodyComposeMusicV1MusicPostCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}
