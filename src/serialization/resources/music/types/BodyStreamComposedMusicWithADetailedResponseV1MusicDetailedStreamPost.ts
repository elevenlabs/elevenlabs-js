import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostRequest,
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostResponse,
} from '../../../../api/resources/music/types/BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost';
import type { MusicModelId } from '../../../types/MusicModelId';
import type { BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan } from './BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan';

export const BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost: core.serialization.Schema<
  BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost.Raw,
  ElevenLabs.music.BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost
> =
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostResponse as unknown as core.serialization.Schema<
    BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost.Raw,
    ElevenLabs.music.BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost
  >;

export declare namespace BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost {
  export interface Raw {
    prompt?: string | null;
    composition_plan?: BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan.Raw | null;
    music_length_ms?: number | null;
    model_id?: MusicModelId.Raw | null;
    seed?: number | null;
    force_instrumental?: boolean | null;
    finetune_id?: string | null;
    finetune_strength?: number | null;
    store_for_inpainting?: boolean | null;
    with_timestamps?: boolean | null;
    with_waveform_visual?: boolean | null;
  }
}
