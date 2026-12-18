import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest,
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse,
} from '../../../../api/resources/music/types/BodyComposeMusicWithADetailedResponseV1MusicDetailedPost';
import type { MusicModelId } from '../../../types/MusicModelId';
import type { BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan } from './BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan';

export const BodyComposeMusicWithADetailedResponseV1MusicDetailedPost: core.serialization.Schema<
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPost.Raw,
  ElevenLabs.music.BodyComposeMusicWithADetailedResponseV1MusicDetailedPost
> =
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse as unknown as core.serialization.Schema<
    BodyComposeMusicWithADetailedResponseV1MusicDetailedPost.Raw,
    ElevenLabs.music.BodyComposeMusicWithADetailedResponseV1MusicDetailedPost
  >;

export declare namespace BodyComposeMusicWithADetailedResponseV1MusicDetailedPost {
  export interface Raw {
    prompt?: string | null;
    composition_plan?: BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan.Raw | null;
    music_length_ms?: number | null;
    model_id?: MusicModelId.Raw | null;
    seed?: number | null;
    force_instrumental?: boolean | null;
    finetune_id?: string | null;
    finetune_strength?: number | null;
    respect_sections_durations?: boolean | null;
    store_for_inpainting?: boolean | null;
    with_timestamps?: boolean | null;
    with_waveform_visual?: boolean | null;
    sign_with_c2pa?: boolean | null;
  }
}
