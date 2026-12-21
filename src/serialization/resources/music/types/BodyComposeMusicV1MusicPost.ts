import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyComposeMusicV1MusicPostRequest,
  bodyComposeMusicV1MusicPostResponse,
} from '../../../../api/resources/music/types/BodyComposeMusicV1MusicPost';
import type { MusicModelId } from '../../../types/MusicModelId';
import type { BodyComposeMusicV1MusicPostCompositionPlan } from './BodyComposeMusicV1MusicPostCompositionPlan';

export const BodyComposeMusicV1MusicPost: core.serialization.Schema<
  BodyComposeMusicV1MusicPost.Raw,
  ElevenLabs.music.BodyComposeMusicV1MusicPost
> = bodyComposeMusicV1MusicPostResponse as unknown as core.serialization.Schema<
  BodyComposeMusicV1MusicPost.Raw,
  ElevenLabs.music.BodyComposeMusicV1MusicPost
>;

export declare namespace BodyComposeMusicV1MusicPost {
  export interface Raw {
    prompt?: string | null;
    composition_plan?: BodyComposeMusicV1MusicPostCompositionPlan.Raw | null;
    music_length_ms?: number | null;
    model_id?: MusicModelId.Raw | null;
    seed?: number | null;
    force_instrumental?: boolean | null;
    finetune_id?: string | null;
    finetune_strength?: number | null;
    respect_sections_durations?: boolean | null;
    store_for_inpainting?: boolean | null;
    sign_with_c2pa?: boolean | null;
  }
}
